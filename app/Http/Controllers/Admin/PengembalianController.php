<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use App\Models\Pengembalian;
use App\Services\ActivityLogService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class PengembalianController extends Controller
{
    /**
     * Display a listing of returns
     */
    public function index(Request $request)
    {
        $query = Pengembalian::with(['peminjaman.user', 'peminjaman.sarpras', 'petugas']);

        // Filter by condition
        if ($request->filled('kondisi')) {
            $query->where('kondisi_alat', $request->kondisi);
        }

        // Filter by date range
        if ($request->filled('start_date')) {
            $query->whereDate('tgl_pengembalian', '>=', $request->start_date);
        }
        if ($request->filled('end_date')) {
            $query->whereDate('tgl_pengembalian', '<=', $request->end_date);
        }

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->whereHas('peminjaman', function ($q) use ($search) {
                $q->where('kode_peminjaman', 'like', "%{$search}%")
                    ->orWhereHas('sarpras', function ($q) use ($search) {
                        $q->where('nama', 'like', "%{$search}%");
                    });
            });
        }

        $pengembalian = $query->latest()->paginate(15);

        return Inertia::render('admin/pengembalian/index', [
            'pengembalian' => $pengembalian,
            'filters' => $request->only(['kondisi', 'start_date', 'end_date', 'search']),
        ]);
    }

    /**
     * Show the form for creating a new return
     */
    public function create()
    {
        // Get active borrowings that haven't been returned
        $activePeminjaman = Peminjaman::with(['user', 'sarpras'])
            ->where('status', Peminjaman::STATUS_DIPINJAM)
            ->doesntHave('pengembalian')
            ->get();

        return Inertia::render('admin/pengembalian/create', [
            'activePeminjaman' => $activePeminjaman,
        ]);
    }

    /**
     * Store a newly returned item
     */
    public function store(Request $request)
    {
        $request->validate([
            'peminjaman_id' => 'required|exists:peminjaman,id',
            'kondisi_alat' => [
                'required',
                Rule::in([
                    Pengembalian::KONDISI_BAIK,
                    Pengembalian::KONDISI_RUSAK_RINGAN,
                    Pengembalian::KONDISI_RUSAK_BERAT,
                    Pengembalian::KONDISI_HILANG,
                ])
            ],
            'deskripsi_kerusakan' => 'nullable|string|required_unless:kondisi_alat,' . Pengembalian::KONDISI_BAIK,
            'foto' => 'nullable|image|max:5120', // 5MB max
        ]);

        $peminjaman = Peminjaman::with('sarpras')->findOrFail($request->peminjaman_id);

        // Validation
        if ($peminjaman->status !== Peminjaman::STATUS_DIPINJAM) {
            return back()->withErrors([
                'message' => 'Can only process return for items with status "dipinjam". Current status: ' . $peminjaman->status
            ]);
        }

        if ($peminjaman->pengembalian) {
            return back()->withErrors([
                'message' => 'This borrowing has already been returned.'
            ]);
        }

        DB::transaction(function () use ($request, $peminjaman) {
            // Handle photo upload
            $fotoPath = null;
            if ($request->hasFile('foto')) {
                $fotoPath = $request->file('foto')->store('pengembalian', 'public');
            }

            // Create pengembalian record
            $pengembalian = Pengembalian::create([
                'peminjaman_id' => $peminjaman->id,
                'tgl_pengembalian' => now(),
                'kondisi_awal' => $peminjaman->sarpras->kondisi_saat_ini,
                'kondisi_alat' => $request->kondisi_alat,
                'deskripsi_kerusakan' => $request->deskripsi_kerusakan,
                'foto_url' => $fotoPath,
                'petugas_id' => Auth::id(),
            ]);

            // Update peminjaman status
            $peminjaman->update([
                'status' => Peminjaman::STATUS_DIKEMBALIKAN,
                'tgl_kembali_actual' => now(),
            ]);

            // Restore stock
            $peminjaman->sarpras->increment('jumlah_stok', $peminjaman->jumlah);

            // Update sarpras condition if damaged
            if ($request->kondisi_alat !== Pengembalian::KONDISI_BAIK) {
                $peminjaman->sarpras->update([
                    'kondisi_saat_ini' => $request->kondisi_alat,
                    'catatan' => 'Rusak saat peminjaman ' . $peminjaman->kode_peminjaman .
                        ': ' . $request->deskripsi_kerusakan,
                ]);

                // For severely damaged or lost items, mark as unavailable
                if (
                    in_array($request->kondisi_alat, [
                        Pengembalian::KONDISI_RUSAK_BERAT,
                        Pengembalian::KONDISI_HILANG
                    ])
                ) {
                    $peminjaman->sarpras->update(['status' => 'tidak_tersedia']);
                }
            }

            // Log activity
            ActivityLogService::logPengembalian($pengembalian);
        });

        return redirect()->route('pengembalian.index')
            ->with('success', 'Return processed successfully');
    }

    /**
     * Display the specified return
     */
    public function show($id)
    {
        $pengembalian = Pengembalian::with([
            'peminjaman.user',
            'peminjaman.sarpras.lokasi',
            'peminjaman.lokasiAsal',
            'petugas'
        ])->findOrFail($id);

        return Inertia::render('admin/pengembalian/show', [
            'pengembalian' => $pengembalian,
        ]);
    }

    /**
     * Scan QR code and get peminjaman details
     */
    public function scanQR(Request $request)
    {
        $request->validate([
            'kode_peminjaman' => 'required|string',
        ]);

        $peminjaman = Peminjaman::with(['user', 'sarpras.lokasi', 'lokasiAsal'])
            ->where('kode_peminjaman', $request->kode_peminjaman)
            ->first();

        if (!$peminjaman) {
            return response()->json([
                'success' => false,
                'message' => 'Borrowing code not found',
            ], 404);
        }

        if ($peminjaman->status !== Peminjaman::STATUS_DIPINJAM) {
            return response()->json([
                'success' => false,
                'message' => 'This borrowing cannot be returned. Status: ' . $peminjaman->status,
            ], 400);
        }

        if ($peminjaman->pengembalian) {
            return response()->json([
                'success' => false,
                'message' => 'This borrowing has already been returned',
            ], 400);
        }

        return response()->json([
            'success' => true,
            'peminjaman' => $peminjaman,
        ]);
    }
}
