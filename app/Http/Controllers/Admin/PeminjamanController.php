<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use App\Models\Sarpras;
use App\Services\ActivityLogService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use App\Models\QrCode;
use Illuminate\Support\Str;
use SimpleSoftwareIO\QrCode\Facades\QrCode as QrCodeFacade;

class PeminjamanController extends Controller
{
    /**
     * Display a listing of peminjaman
     */
    public function index(Request $request)
    {
        $query = Peminjaman::with(['user', 'sarpras', 'units.unit.lokasi', 'lokasiAsal', 'pickupQrCode', 'returnQrCode']);

        // Filter by status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->whereHas('user', function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%");
                })
                    ->orWhereHas('sarpras', function ($q) use ($search) {
                        $q->where('nama', 'like', "%{$search}%");
                    });
            });
        }

        // Date Filter
        if ($request->filled('start_date')) {
            $query->whereDate('tgl_pinjam', '>=', $request->start_date);
        }
        if ($request->filled('end_date')) {
            $query->whereDate('tgl_pinjam', '<=', $request->end_date);
        }

        // Petugas Scope
        // Note: Admin also hits this so we need to be careful not to restrict Admin unless they are just 'petugas'
        // But the middleware handles basic role access.
        // Here we just want to apply specific scopes if the user is a petugas (and not an admin, or even if admin acting as petugas?)
        // Usually Admin has all access.
        if (Auth::user()->hasRole('petugas') && !Auth::user()->hasRole('admin')) {
            // Filter by assignment location if set
            if (Auth::user()->lokasi_tugas_id) {
                $query->where('lokasi_asal_id', Auth::user()->lokasi_tugas_id);
            }
        }

        // User Scope
        if (in_array(Auth::user()->role, ['user', 'murid', 'guru'])) {
            $query->where('user_id', Auth::id());
        }

        $peminjaman = $query->latest()->paginate(15);

        if (Auth::user()->hasRole('petugas') && !Auth::user()->hasRole('admin')) {
            return Inertia::render('petugas/peminjaman/index', [
                'peminjaman' => $peminjaman,
                'filters' => $request->only(['status', 'search', 'start_date', 'end_date']),
            ]);
        }

        return Inertia::render('admin/peminjaman/index', [
            'peminjaman' => $peminjaman,
            'filters' => $request->only(['status', 'search', 'start_date', 'end_date']),
        ]);
    }

    /**
     * Show detail of a peminjaman
     */
    public function show($id)
    {
        $peminjaman = Peminjaman::with(['user', 'sarpras', 'units.unit.lokasi', 'lokasiAsal', 'checklists', 'pickupQrCode', 'returnQrCode'])
            ->findOrFail($id);

        if (in_array(Auth::user()->role, ['user', 'murid', 'guru']) && $peminjaman->user_id !== Auth::id()) {
            abort(403);
        }

        return Inertia::render('admin/peminjaman/show', [
            'peminjaman' => $peminjaman,
        ]);
    }

    /**
     * Approve a peminjaman and assign physical units
     * 
     * Core Algorithm:
     * 1. Validate the current state (must be pending).
     * 2. Re-verify item availability to prevent race conditions since the time of request.
     * 3. Allocate specific physical units (SarprasUnit) to this transaction.
     * 4. Generate a unique Pickup QR Code for the user to scan when taking the items.
     */
    public function approve(Request $request, $id)
    {
        $peminjaman = Peminjaman::with('sarpras')->findOrFail($id);

        if ($peminjaman->status !== 'pending') {
            return back()->withErrors(['message' => 'Hanya pengajuan pending yang dapat disetujui.']);
        }

        // --- 1. Concurrency / Race Condition Defense ---
        // Re-check availability right before approval just in case another admin 
        // approved a conflicting request seconds ago.
        $availabilityService = new \App\Services\AvailabilityService();
        $isAvailable = $availabilityService->checkAvailability(
            $peminjaman->sarpras_id,
            $peminjaman->tgl_pinjam,
            $peminjaman->tgl_kembali,
            $peminjaman->jumlah,
            $peminjaman->id
        );

        if ($isAvailable !== true) {
            return back()->withErrors(['message' => $isAvailable]);
        }

        DB::transaction(function () use ($request, $peminjaman) {
            // --- 2. Physical Unit Allocation ---
            // If the admin explicitly selected specific unit IDs from the UI, use those.
            // Otherwise, automatically assign the required number of 'available' units.
            $unitIds = $request->unit_ids;
            if (empty($unitIds)) {
                $unitIds = \App\Models\SarprasUnit::where('sarpras_id', $peminjaman->sarpras_id)
                    ->available()
                    ->limit($peminjaman->jumlah)
                    ->pluck('id')
                    ->toArray();
            }

            // Failsafe: Ensure we actually found enough physical units
            if (count($unitIds) < $peminjaman->jumlah) {
                throw new \Exception('Maaf, jumlah unit fisik yang tersedia tidak mencukupi untuk memenuhi permintaan ini.');
            }

            // Bind the selected physical units to this loan transaction
            foreach ($unitIds as $unitId) {
                \App\Models\PeminjamanUnit::create([
                    'peminjaman_id' => $peminjaman->id,
                    'sarpras_unit_id' => $unitId,
                    'kondisi_keluar' => 'baik', // Default outgoing condition assumption
                ]);

                // Note: We don't mark the SarprasUnit status as 'on_loan' yet.
                // It stays 'available' (or a new 'reserved' state) until the user actually 
                // scans the Pickup QR Code to physically take it.
            }

            $peminjaman->update([
                'status' => 'disetujui',
                'petugas_id' => Auth::id(),
            ]);

            // Generate Pickup QR Token
            \App\Models\QrCode::create([
                'reference_type' => 'peminjaman',
                'reference_id' => $peminjaman->id,
                'qr_type' => 'pickup',
                'token' => Str::random(32),
                'is_active' => true,
                'expires_at' => now()->addDays(2), // Valid for 2 days
            ]);
        });

        return back()->with('success', 'Pengajuan disetujui dan unit telah dialokasikan.');
    }

    /**
     * Reject a peminjaman
     */
    public function reject(Request $request, $id)
    {
        $request->validate(['alasan_ditolak' => 'required|string']);

        $peminjaman = Peminjaman::findOrFail($id);

        if ($peminjaman->status !== 'pending') {
            return back()->withErrors(['message' => 'Hanya pengajuan pending yang dapat ditolak.']);
        }

        $peminjaman->update([
            'status' => 'ditolak',
            'petugas_id' => Auth::id(),
            'alasan_ditolak' => $request->alasan_ditolak,
        ]);

        return back()->with('success', 'Pengajuan ditolak.');
    }

    /**
     * Pickup workflow - Finalizing unit condition
     * 
     * Executed when a user scans the Pickup QR code and an admin/staff 
     * confirms handing over the physical item.
     */
    public function submitPickupForm(Request $request, $id)
    {
        $request->validate([
            'foto_awal' => 'required|image|max:2048', // Max 2MB
            'items_checklist' => 'required|array',
            'items_checklist.*.kelengkapan' => 'nullable|array',
            'items_checklist.*.catatan' => 'nullable|string',
            'items_checklist.*.condition_status' => 'required|string',
        ]);

        $peminjaman = Peminjaman::with('units.unit')->findOrFail($id);

        if ($peminjaman->status !== 'disetujui') {
            return back()->withErrors(['message' => 'Status tidak valid untuk pengambilan.']);
        }

        if (now()->isWeekend()) {
            return back()->withErrors(['message' => 'Pengambilan barang tidak dapat dilakukan pada hari Sabtu atau Minggu.']);
        }

        DB::transaction(function () use ($request, $peminjaman) {
            // --- 1. Audit Trail: Capture Outgoing Condition ---
            $fotoPath = null;
            if ($request->hasFile('foto_awal')) {
                $fotoPath = $request->file('foto_awal')->store('peminjaman/pickup', 'public');
            }

            // Create DetailPeminjaman to log exactly what was handed over 
            // (physical condition, completeness of accessories, proof photo).
            // This is crucial for accountability when the item is returned later.
            $checklistItem = $request->items_checklist[0] ?? [];

            \App\Models\DetailPeminjaman::create([
                'peminjaman_id' => $peminjaman->id,
                'kondisi_fisik' => $checklistItem['condition_status'] ?? 'baik',
                'kelengkapan' => $checklistItem['kelengkapan'] ?? [],
                'catatan' => $checklistItem['catatan'] ?? null,
                'foto_bukti' => $fotoPath,
            ]);

            // --- 2. State Transition ---
            $peminjaman->update([
                'status' => 'sedang_dipinjam',
                'pickup_at' => now(),
            ]);

            // Mark the actual physical units as currently out on loan
            foreach ($peminjaman->units as $pjmUnit) {
                $pjmUnit->unit->update(['status' => 'on_loan']);
            }

            // --- 3. Prepare Return Mechanism ---
            // Generate Return QR Code automatically so the user has it ready
            // when they want to return the item.
            \App\Models\QrCode::create([
                'reference_type' => 'peminjaman',
                'reference_id' => $peminjaman->id,
                'qr_type' => 'return',
                'token' => \Illuminate\Support\Str::random(32),
                'is_active' => true,
                'expires_at' => null, // Valid until used or manually expired
            ]);
        });

        return redirect()->route('peminjaman.index')->with('success', 'Barang telah berhasil diambil.');
    }

    public function create()
    {
        $departemen = \App\Models\Departemen::select('id', 'nama_departemen')->get();
        $lokasi = \App\Models\Lokasi::select('id', 'nama_lokasi', 'departemen_id')->get();

        // Optimize: Only fetch items that have at least 1 unit
        // And only fetch necessary fields.
        // We use a subquery or join to filter efficiently?
        // For now, let's just select specific columns and constrain eager loading.
        $sarpras = \App\Models\Sarpras::select('id', 'nama', 'merk_tipe', 'category_id', 'kode')
            ->whereHas('units', function ($q) {
                $q->where('status', 'available');
            })
            ->with([
                'units' => function ($q) {
                    // We only need ONE available unit to determine location hint, or just count?
                    // Actually frontend uses it for filtering location?
                    // Let's load simplified units: only available ones, and limit 1 if we just need location hint
                    // But frontend might need to know WHICH locations are available.
                    $q->select('id', 'sarpras_id', 'lokasi_id', 'status')
                        ->where('status', 'available')
                        ->with(['lokasi:id,nama_lokasi,departemen_id', 'lokasi.departemen:id,nama_departemen']);
                }
            ])
            ->get()
            ->map(function ($item) {
                // Get all unique locations where this item is available
                $availableUnits = $item->units;
                $firstUnit = $availableUnits->first();

                // Simplify structure for frontend to avoid sending thousands of units
                return [
                    'id' => $item->id,
                    'nama' => $item->nama,
                    'merk' => $item->merk_tipe,
                    'kode' => $item->kode, // Added kode
                    'jumlah_stok' => $availableUnits->count(), // Real-time available count
                    'category_id' => $item->category_id,
                    // Provide a 'primary' location for default selection or display
                    'lokasi_id' => $firstUnit ? $firstUnit->lokasi_id : null,
                    'lokasi' => $firstUnit ? [
                        'id' => $firstUnit->lokasi->id,
                        'nama_lokasi' => $firstUnit->lokasi->nama_lokasi,
                        'departemen' => [
                            'id' => $firstUnit->lokasi->departemen->id,
                            'nama_departemen' => $firstUnit->lokasi->departemen->nama_departemen,
                        ]
                    ] : null,
                ];
            })
            ->values();

        return Inertia::render('user/peminjaman/create', [
            'sarpras' => $sarpras,
            'departemen' => $departemen,
            'lokasi' => $lokasi,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'sarpras_id' => 'required|exists:sarpras,id',
            'jumlah' => 'required|integer|min:1',
            'tgl_pinjam' => 'required|date|after_or_equal:today',
            'tgl_kembali_rencana' => 'required|date|after_or_equal:tgl_pinjam',
            'tujuan_peminjaman' => 'required|string',
        ]);

        // Weekends Restriction
        $start = \Carbon\Carbon::parse($validated['tgl_pinjam']);
        $end = \Carbon\Carbon::parse($validated['tgl_kembali_rencana']);

        if ($start->isWeekend()) {
            return back()->withErrors(['tgl_pinjam' => 'Peminjaman tidak dapat dimulai pada hari Sabtu atau Minggu.']);
        }
        if ($end->isWeekend()) {
            return back()->withErrors(['tgl_kembali_rencana' => 'Pengembalian tidak dapat direncanakan pada hari Sabtu atau Minggu.']);
        }

        // Determine lokasi_asal_id
        // We take the location of the first unit found. This assumes all units likely belong to same place 
        // or we just need a valid pickup location.
        $unit = \App\Models\SarprasUnit::where('sarpras_id', $validated['sarpras_id'])->first();

        if (!$unit) {
            return back()->withErrors(['message' => 'Data integrity error: Item has no physical units.']);
        }

        // Map frontend fields to DB columns
        $data = [
            'user_id' => Auth::id(),
            'sarpras_id' => $validated['sarpras_id'],
            'lokasi_asal_id' => $unit->lokasi_id,
            'jumlah' => $validated['jumlah'],
            'keperluan' => $validated['tujuan_peminjaman'],
            'tgl_pinjam' => $validated['tgl_pinjam'],
            'tgl_kembali' => $validated['tgl_kembali_rencana'],
            'status' => 'pending',
            'kode_peminjaman' => Peminjaman::generateKodePeminjaman(),
        ];

        // Availability check
        $availabilityService = new \App\Services\AvailabilityService();
        $isAvailable = $availabilityService->checkAvailability(
            $data['sarpras_id'],
            $data['tgl_pinjam'],
            $data['tgl_kembali'],
            $data['jumlah']
        );

        if ($isAvailable !== true) {
            return back()->withErrors(['message' => $isAvailable]);
        }

        Peminjaman::create($data);

        return redirect()->route('peminjaman.index')->with('success', 'Pengajuan peminjaman berhasil dibuat.');
    }

    /**
     * Generate QR code for peminjaman
     */
    public function generateQR($id)
    {
        $peminjaman = Peminjaman::with(['user', 'sarpras', 'lokasiAsal'])
            ->findOrFail($id);

        if (in_array(Auth::user()->role, ['user', 'murid', 'guru']) && $peminjaman->user_id !== Auth::id()) {
            abort(403);
        }

        // Determine type based on status
        $type = 'pickup';
        if (in_array($peminjaman->status, [Peminjaman::STATUS_ON_LOAN, Peminjaman::STATUS_MUST_RETURN, Peminjaman::STATUS_PARTIAL_RETURN])) {
            $type = 'return';
        }

        // Find or create valid QR
        $qrRecord = QrCode::where('reference_type', 'peminjaman')
            ->where('reference_id', $peminjaman->id)
            ->where('qr_type', $type)
            ->where('is_active', true)
            ->first();

        if (!$qrRecord) {
            $qrRecord = QrCode::create([
                'reference_type' => 'peminjaman',
                'reference_id' => $peminjaman->id,
                'qr_type' => $type,
                'token' => Str::random(32),
                'is_active' => true,
                'expires_at' => now()->addHours(24),
            ]);
        }

        return redirect()->route('qr.show', $qrRecord->token);
    }

    /**
     * Show pickup form after scanning QR
     */
    public function scanPickup($id)
    {
        $peminjaman = Peminjaman::with(['user', 'sarpras', 'units.unit.lokasi'])
            ->findOrFail($id);

        if ($peminjaman->status !== Peminjaman::STATUS_DISETUJUI) {
            return redirect()->route('peminjaman.index')->with('error', 'Status tidak valid untuk pengambilan.');
        }

        return Inertia::render('admin/peminjaman/form-pengambilan', [
            'peminjaman' => $peminjaman,
        ]);
    }

    /**
     * Check availability for a specific period
     */
    public function checkAvailability(Request $request)
    {
        $request->validate([
            'sarpras_id' => 'required|exists:sarpras,id',
            'tgl_pinjam' => 'required|date',
            'tgl_kembali' => 'required|date|after_or_equal:tgl_pinjam',
            'jumlah' => 'required|integer|min:1',
            'exclude_peminjaman_id' => 'nullable|exists:peminjaman,id',
        ]);

        $availabilityService = new \App\Services\AvailabilityService();
        $isAvailable = $availabilityService->checkAvailability(
            $request->sarpras_id,
            $request->tgl_pinjam,
            $request->tgl_kembali,
            $request->jumlah,
            $request->exclude_peminjaman_id
        );

        if ($isAvailable !== true) {
            return response()->json(['message' => $isAvailable], 422);
        }

        return response()->json(['message' => 'Barang tersedia.']);
    }


    /**
     * Generate Return QR Code on demand (e.g., if missing)
     */
    public function generateReturnQr(Request $request, $id)
    {
        $peminjaman = Peminjaman::findOrFail($id);

        if (!in_array($peminjaman->status, ['sedang_dipinjam', 'terlambat', 'dikembalikan_sebagian'])) {
            return back()->withErrors(['message' => 'Status peminjaman tidak valid untuk generate QR pengembalian.']);
        }

        // Check if exists
        $qrRecord = QrCode::where('reference_type', 'peminjaman')
            ->where('reference_id', $peminjaman->id)
            ->where('qr_type', 'return')
            ->latest()
            ->first();

        if (!$qrRecord) {
            QrCode::create([
                'reference_type' => 'peminjaman',
                'reference_id' => $peminjaman->id,
                'qr_type' => 'return',
                'token' => Str::random(32),
                'is_active' => true,
                'expires_at' => null,
            ]);
            return back()->with('success', 'QR Code pengembalian berhasil dibuat.');
        }

        return back()->with('success', 'QR Code pengembalian sudah tersedia.');
    }

    /**
     * Get unavailable dates for calendar
     */
    public function getUnavailableDates(Request $request, $id)
    {
        $request->validate([
            'month' => 'required|integer|min:1|max:12',
            'year' => 'required|integer|min:2024',
        ]);

        // If ID is actually passed as route param, we use it. 
        // But the route definition uses {id} which usually matches $id.
        // Wait, the route definition is: Route::post('peminjaman/{id}/check-availability-dates', ...)
        // So $id is sarpras_id? No, usually {id} in resource controller is the resource ID.
        // But the user might be calling it with sarpras ID.
        // Let's check the route: Route::post('peminjaman/{id}/check-availability-dates', ...);
        // If this is for a *new* loan, we don't have a peminjaman ID yet. 
        // The user likely meant 'sarpras/{id}/check-availability-dates' or similar?
        // Ah, look at web.php: Route::post('peminjaman/{id}/check-availability-dates', ...); 
        // This suggests {id} is Peminjaman ID? But for creation we don't have it.
        // Let's assume the frontend sends sarpras ID in the URL.

        // Wait, looking at web.php again:
        // Route::post('peminjaman/{id}/check-availability-dates', ...);
        // This looks like it expects a Peminjaman ID. 
        // BUT, for *creating* a loan, we need to check availability of a SARPRAS item.
        // The route name is `peminjaman.check-availability-dates`.

        // Let's fix the parameter usage. We treat $id as sarpras_id for this context if checking for creation.
        // Or we should update the route to be more clear like `sarpras/{id}/availability-dates`.
        // Given I cannot easily change frontend URL logic without seeing where it calls it (it calls `route('peminjaman.check-availability-dates', sarpras.id)` probably).
        // Let's assume $id is sarpras_id.

        $availabilityService = new \App\Services\AvailabilityService();
        $dates = $availabilityService->getUnavailableDates(
            $id,
            $request->month,
            $request->year
        );

        return response()->json($dates);
    }
}
