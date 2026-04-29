<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use App\Models\Pengembalian;
use App\Services\ActivityLogService;
use App\Services\MinioStorageService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

use App\Models\ChecklistKondisi;
use Illuminate\Support\Str;

class PengembalianController extends Controller
{
    /**
     * Display a listing of returns
     */
    public function index(Request $request)
    {
        $query = Pengembalian::with([
            'peminjaman.user',
            'peminjaman.sarpras',
            'peminjaman.details', // For initial condition
            'details', // For return details/checklist
            'petugas',
        ]);

        // Filter by date range
        if ($request->filled('start_date')) {
            $query->whereDate('tgl_pengembalian', '>=', $request->start_date);
        }
        if ($request->filled('end_date')) {
            $query->whereDate('tgl_pengembalian', '<=', $request->end_date);
        }

        $pengembalian = $query->latest()->paginate(15);

        return Inertia::render('admin/pengembalian/index', [
            'pengembalian' => $pengembalian,
            'filters' => $request->only(['start_date', 'end_date']),
        ]);
    }

    /**
     * Show the form for creating a new return
     */
    public function create()
    {
        $activePeminjaman = Peminjaman::with(['user', 'sarpras', 'units.unit', 'details', 'lokasiAsal'])
            ->whereIn('status', ['sedang_dipinjam', 'terlambat'])
            ->get();

        return Inertia::render('admin/pengembalian/create', [
            'activePeminjaman' => $activePeminjaman,
        ]);
    }

    /**
     * Store a newly returned item
     * 
     * Core Algorithm:
     * 1. Validate incoming data (unit conditions, photos).
     * 2. Ensure loan is in a returnable state and it's a valid day.
     * 3. Record the master return document (Pengembalian).
     * 4. Iterate over each physical unit returned:
     *    - Update its current physical condition.
     *    - Update its availability status based on condition (e.g., broken -> maintenance).
     *    - Record a specific DetailPengembalian for audit.
     * 5. Close the loan (Peminjaman) by marking it as 'selesai' (completed).
     */
    public function store(Request $request)
    {
        $request->validate([
            'peminjaman_id' => 'required|exists:peminjaman,id',
            'unit_conditions' => 'required|array',
            'unit_conditions.*.unit_id' => 'required|exists:sarpras_units,id',
            'unit_conditions.*.kondisi' => 'required|in:baik,rusak_ringan,rusak_berat,hilang',
        ]);

        $peminjaman = Peminjaman::with('units.unit')->findOrFail($request->peminjaman_id);

        if ($peminjaman->status === 'selesai' || $peminjaman->status === 'kembali') {
            return back()->withErrors(['message' => 'Peminjaman ini sudah dikembalikan.']);
        }

        if (now()->isWeekend()) {
            return back()->withErrors(['message' => 'Pengembalian barang tidak dapat dilakukan pada hari Sabtu atau Minggu.']);
        }

        DB::transaction(function () use ($request, $peminjaman) {
            // Upload Return Photo
            $fotoPath = null;
            if ($request->hasFile('foto')) {
                $fotoPath = $request->file('foto')->store('peminjaman/return', 'public');
            }

            // --- 1. Master Return Record ---
            // Create the main return header containing the overall summary
            // (who received it, general condition, proof photo)
            $pengembalian = Pengembalian::create([
                'peminjaman_id' => $peminjaman->id,
                'tgl_pengembalian' => now(),
                'petugas_id' => Auth::id(),
                'jumlah_kembali' => $peminjaman->jumlah,
                'foto_url' => $fotoPath,
                'deskripsi_kerusakan' => $request->deskripsi_kerusakan ?? null, // General description
                'kondisi_alat' => count($request->unit_conditions) > 0 ? $request->unit_conditions[0]['kondisi'] : 'baik', // Summary condition
            ]);

            // Get initial pickup details to compare against return condition
            $pickupDetail = $peminjaman->details()->first();

            // --- 2. Per-Unit State Machine Updates ---
            foreach ($request->unit_conditions as $cond) {
                $unit = \App\Models\SarprasUnit::findOrFail($cond['unit_id']);

                // Map physical condition to inventory availability status.
                // This is critical so damaged items don't automatically get re-assigned to new loans.
                $statusMap = [
                    'baik' => 'available',
                    'rusak_ringan' => 'maintenance',
                    'rusak_berat' => 'broken', // Use broken for heavy damage
                    'hilang' => 'lost',
                ];

                $newStatus = $statusMap[$cond['kondisi']] ?? 'available';

                // Update physical unit
                $unit->update([
                    'kondisi' => $cond['kondisi'],
                    'status' => $newStatus,
                ]);

                // Update linkage record (PeminjamanUnit)
                \App\Models\PeminjamanUnit::where('peminjaman_id', $peminjaman->id)
                    ->where('sarpras_unit_id', $unit->id)
                    ->update(['kondisi_kembali' => $cond['kondisi']]);

                // Create DetailPengembalian record for granular audit trail
                \App\Models\DetailPengembalian::create([
                    'pengembalian_id' => $pengembalian->id,
                    'detail_peminjaman_id' => $pickupDetail ? $pickupDetail->id : null,
                    'kondisi_akhir' => $cond['kondisi'],
                    'status_perubahan' => ($pickupDetail && $pickupDetail->kondisi_fisik !== $cond['kondisi']) ? 'berubah' : 'sama',
                    'kelengkapan_kembali' => $request->has('kelengkapan_kembali') ? json_decode($request->kelengkapan_kembali, true) : null,
                    'foto_bukti' => $fotoPath, // Share same photo for now if per-item photo not requested
                    'keterangan' => $request->deskripsi_kerusakan ?? null,
                ]);
            }

            // --- 3. Close the Loan ---
            $peminjaman->update([
                'status' => 'selesai',
                'tgl_kembali_aktual' => now(),
            ]);

            ActivityLogService::log(Auth::id(), 'Item returned', 'Peminjaman ID: ' . $peminjaman->id . ' - Kondisi: ' . ($request->unit_conditions[0]['kondisi'] ?? 'baik'));
        });

        return redirect()->route('pengembalian.index')
            ->with('success', 'Pengembalian berhasil diproses.');
    }

    /**
     * Show detail of a return
     */
    public function show($id)
    {
        $pengembalian = Pengembalian::with([
            'peminjaman.user',
            'peminjaman.sarpras',
            'petugas'
        ])->findOrFail($id);

        return Inertia::render('admin/pengembalian/show', [
            'pengembalian' => $pengembalian,
        ]);
    }

    /**
     * Show return checklist form
     */
    public function returnChecklist($code)
    {
        $peminjaman = Peminjaman::with(['user', 'sarpras', 'details', 'units.unit'])
            ->where('kode_peminjaman', $code)
            ->firstOrFail();

        // Security Check & Access Control
        // Users cannot manually visit this URL to fake a return.
        // They must either be scanned via QR Code (which sets the session) 
        // OR be a staff member (admin/petugas) manually initiating the return.
        if (!Auth::user()->hasRole(['admin', 'petugas']) && !session()->get('qr_verified_return_' . $peminjaman->kode_peminjaman)) {
            return redirect()->route('dashboard')->with('error', 'Akses ditolak. Silakan scan QR code pengembalian.');
        }

        return Inertia::render('admin/pengembalian/form-checklist-pengembalian', [
            'peminjaman' => $peminjaman
        ]);
    }

    /**
     * Handle QR scan (legacy/fallback if needed)
     */
    public function scanQR(Request $request)
    {
        $request->validate(['token' => 'required|string']);

        $qr = \App\Models\QrCode::where('token', $request->token)
            ->where('qr_type', 'return')
            ->where('is_active', true)
            ->first();

        if (!$qr) {
            return response()->json(['success' => false, 'message' => 'QR Code tidak valid atau sudah kadaluarsa.'], 404);
        }

        $peminjaman = Peminjaman::with(['user', 'sarpras', 'details', 'lokasiAsal'])->find($qr->reference_id);

        if (!$peminjaman) {
            return response()->json(['success' => false, 'message' => 'Data peminjaman tidak ditemukan.'], 404);
        }

        // Verified
        // session()->put('qr_verified_return_' . $peminjaman->kode_peminjaman, true); // Not needed for this flow

        return response()->json([
            'success' => true,
            'peminjaman' => $peminjaman,
            'kode_peminjaman' => $peminjaman->kode_peminjaman // Send back the code for frontend matching
        ]);
    }
}
