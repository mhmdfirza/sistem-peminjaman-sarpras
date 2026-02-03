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
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class PeminjamanController extends Controller
{
    /**
     * Display a listing of peminjaman
     */
    public function index(Request $request)
    {
        $query = Peminjaman::with(['user', 'sarpras', 'lokasiAsal', 'petugas']);

        // Filter by status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        // Filter by date range
        if ($request->filled('start_date')) {
            $query->whereDate('tgl_pinjam', '>=', $request->start_date);
        }
        if ($request->filled('end_date')) {
            $query->whereDate('tgl_pinjam', '<=', $request->end_date);
        }

        // Filter by user
        if ($request->filled('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('kode_peminjaman', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($q) use ($search) {
                        $q->where('name', 'like', "%{$search}%");
                    })
                    ->orWhereHas('sarpras', function ($q) use ($search) {
                        $q->where('nama', 'like', "%{$search}%");
                    });
            });
        }

        $peminjaman = $query->latest()->paginate(15);

        return Inertia::render('admin/peminjaman/index', [
            'peminjaman' => $peminjaman,
            'filters' => $request->only(['status', 'start_date', 'end_date', 'user_id', 'search']),
        ]);
    }

    /**
     * Show detail of a peminjaman
     */
    public function show($id)
    {
        $peminjaman = Peminjaman::with(['user', 'sarpras.lokasi', 'lokasiAsal', 'petugas', 'pengembalian'])
            ->findOrFail($id);

        return Inertia::render('admin/peminjaman/show', [
            'peminjaman' => $peminjaman,
        ]);
    }

    /**
     * Approve a peminjaman
     */
    public function approve(Request $request, $id)
    {
        $peminjaman = Peminjaman::with('sarpras')->findOrFail($id);

        // Validation
        if ($peminjaman->status !== Peminjaman::STATUS_MENUNGGU) {
            return back()->withErrors([
                'message' => 'Only pending requests can be approved. Current status: ' . $peminjaman->status
            ]);
        }

        // Check stock availability
        if ($peminjaman->sarpras->jumlah_stok < $peminjaman->jumlah) {
            return back()->withErrors([
                'message' => 'Insufficient stock. Available: ' . $peminjaman->sarpras->jumlah_stok .
                    ', Requested: ' . $peminjaman->jumlah
            ]);
        }

        DB::transaction(function () use ($peminjaman) {
            // Update peminjaman status
            $peminjaman->update([
                'status' => Peminjaman::STATUS_DISETUJUI,
                'petugas_id' => Auth::id(),
            ]);

            // Decrease stock
            $peminjaman->sarpras->decrement('jumlah_stok', $peminjaman->jumlah);

            // Log activity
            ActivityLogService::logPeminjamanApproved($peminjaman);
        });

        return back()->with('success', 'Borrowing request approved successfully');
    }

    /**
     * Reject a peminjaman
     */
    public function reject(Request $request, $id)
    {
        $request->validate([
            'alasan_ditolak' => 'required|string|min:10',
        ]);

        $peminjaman = Peminjaman::findOrFail($id);

        // Validation
        if ($peminjaman->status !== Peminjaman::STATUS_MENUNGGU) {
            return back()->withErrors([
                'message' => 'Only pending requests can be rejected. Current status: ' . $peminjaman->status
            ]);
        }

        $peminjaman->update([
            'status' => Peminjaman::STATUS_DITOLAK,
            'petugas_id' => Auth::id(),
            'alasan_ditolak' => $request->alasan_ditolak,
        ]);

        // Log activity
        ActivityLogService::logPeminjamanRejected($peminjaman, $request->alasan_ditolak);

        return back()->with('success', 'Borrowing request rejected');
    }

    /**
     * Update status (e.g., from disetujui to dipinjam)
     */
    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => [
                'required',
                Rule::in([
                    Peminjaman::STATUS_DIPINJAM,
                    Peminjaman::STATUS_DIKEMBALIKAN
                ])
            ],
        ]);

        $peminjaman = Peminjaman::findOrFail($id);
        $oldStatus = $peminjaman->status;

        // Validation based on current status
        $validTransitions = [
            Peminjaman::STATUS_DISETUJUI => [Peminjaman::STATUS_DIPINJAM],
            Peminjaman::STATUS_DIPINJAM => [Peminjaman::STATUS_DIKEMBALIKAN],
        ];

        if (
            !isset($validTransitions[$oldStatus]) ||
            !in_array($request->status, $validTransitions[$oldStatus])
        ) {
            return back()->withErrors([
                'message' => 'Invalid status transition from ' . $oldStatus . ' to ' . $request->status
            ]);
        }

        $peminjaman->update([
            'status' => $request->status,
            'tgl_kembali_actual' => $request->status === Peminjaman::STATUS_DIKEMBALIKAN ? now() : null,
        ]);

        // Log activity
        ActivityLogService::logPeminjamanStatusUpdated($peminjaman, $oldStatus, $request->status);

        return back()->with('success', 'Status updated successfully');
    }

    /**
     * Generate QR code for peminjaman
     */
    public function generateQR($id)
    {
        $peminjaman = Peminjaman::with(['user', 'sarpras', 'lokasiAsal'])
            ->findOrFail($id);

        // Generate QR code
        $qrCode = QrCode::format('png')
            ->size(300)
            ->generate($peminjaman->kode_peminjaman);

        // Create receipt data
        $receiptData = [
            'kode' => $peminjaman->kode_peminjaman,
            'peminjam' => $peminjaman->user->name,
            'barang' => $peminjaman->sarpras->nama,
            'jumlah' => $peminjaman->jumlah,
            'tgl_pinjam' => $peminjaman->tgl_pinjam->format('d/m/Y H:i'),
            'tgl_kembali' => $peminjaman->tgl_kembali_rencana->format('d/m/Y'),
            'lokasi' => $peminjaman->lokasiAsal->nama ?? '-',
            'qr' => base64_encode($qrCode),
        ];

        return Inertia::render('admin/peminjaman/qr-receipt', [
            'receipt' => $receiptData,
        ]);
    }

    /**
     * Check availability to prevent double booking
     */
    public function checkAvailability(Request $request)
    {
        $request->validate([
            'sarpras_id' => 'required|exists:sarpras,id',
            'tgl_pinjam' => 'required|date',
            'tgl_kembali_rencana' => 'required|date|after_or_equal:tgl_pinjam',
            'jumlah' => 'required|integer|min:1',
        ]);

        $sarpras = Sarpras::findOrFail($request->sarpras_id);

        // Count active borrowings that overlap with requested dates
        $overlappingBorrowings = Peminjaman::where('sarpras_id', $request->sarpras_id)
            ->whereIn('status', [
                Peminjaman::STATUS_MENUNGGU,
                Peminjaman::STATUS_DISETUJUI,
                Peminjaman::STATUS_DIPINJAM
            ])
            ->where(function ($query) use ($request) {
                $query->whereBetween('tgl_pinjam', [$request->tgl_pinjam, $request->tgl_kembali_rencana])
                    ->orWhereBetween('tgl_kembali_rencana', [$request->tgl_pinjam, $request->tgl_kembali_rencana])
                    ->orWhere(function ($q) use ($request) {
                        $q->where('tgl_pinjam', '<=', $request->tgl_pinjam)
                            ->where('tgl_kembali_rencana', '>=', $request->tgl_kembali_rencana);
                    });
            })
            ->sum('jumlah');

        $availableStock = $sarpras->jumlah_stok - $overlappingBorrowings;
        $isAvailable = $availableStock >= $request->jumlah;

        return response()->json([
            'available' => $isAvailable,
            'available_stock' => max(0, $availableStock),
            'total_stock' => $sarpras->jumlah_stok,
            'requested' => $request->jumlah,
        ]);
    }
}
