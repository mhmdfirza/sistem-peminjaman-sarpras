<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\CatatanPengaduan;
use App\Models\Pengaduan;
use App\Services\ActivityLogService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class PengaduanController extends Controller
{
    /**
     * Display a listing of complaints (Admin/Petugas)
     */
    public function index(Request $request)
    {
        $query = Pengaduan::with(['user', 'petugas', 'catatanPengaduan']);

        // Filter by status
        if ($request->filled('status')) {
            $query->byStatus($request->status);
        }

        // Filter by date range
        if ($request->filled('start_date')) {
            $query->whereDate('created_at', '>=', $request->start_date);
        }
        if ($request->filled('end_date')) {
            $query->whereDate('created_at', '<=', $request->end_date);
        }

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('judul', 'like', "%{$search}%")
                    ->orWhere('deskripsi', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($q) use ($search) {
                        $q->where('name', 'like', "%{$search}%");
                    });
            });
        }

        $pengaduan = $query->latest()->paginate(15);

        return Inertia::render('admin/pengaduan/index', [
            'pengaduan' => $pengaduan,
            'filters' => $request->only(['status', 'start_date', 'end_date', 'search']),
        ]);
    }

    /**
     * Display the specified complaint (Admin/Petugas)
     */
    public function show($id)
    {

        $pengaduan = Pengaduan::with([
            'user',
            'petugas',
            'catatanPengaduan.user'
        ])->findOrFail($id);

        return Inertia::render('admin/pengaduan/show', [
            'pengaduan' => $pengaduan,
        ]);
    }

    /**
     * Update complaint status (Admin/Petugas)
     */
    public function updateStatus(Request $request, $id)
    {

        $request->validate([
            'status' => [
                'required',
                Rule::in([
                    Pengaduan::STATUS_BARU,
                    Pengaduan::STATUS_DIPROSES,
                    Pengaduan::STATUS_SELESAI,
                ])
            ],
        ]);

        $pengaduan = Pengaduan::findOrFail($id);
        $oldStatus = $pengaduan->status;

        // Status flow validation
        $validTransitions = [
            Pengaduan::STATUS_BARU => [Pengaduan::STATUS_DIPROSES, Pengaduan::STATUS_SELESAI],
            Pengaduan::STATUS_DIPROSES => [Pengaduan::STATUS_SELESAI],
        ];

        if (
            !isset($validTransitions[$oldStatus]) ||
            !in_array($request->status, $validTransitions[$oldStatus])
        ) {
            return back()->withErrors([
                'message' => 'Invalid status transition from ' . $oldStatus . ' to ' . $request->status
            ]);
        }

        DB::transaction(function () use ($pengaduan, $request, $oldStatus) {
            $pengaduan->update([
                'status' => $request->status,
                'petugas_id' => Auth::id(),
            ]);

            // Auto-add note when status changes
            CatatanPengaduan::create([
                'pengaduan_id' => $pengaduan->id,
                'user_id' => Auth::id(),
                'catatan' => 'Status changed from ' . $oldStatus . ' to ' . $request->status,
            ]);

            // Log activity
            ActivityLogService::logPengaduanStatusUpdated($pengaduan, $oldStatus, $request->status);
        });

        return back()->with('success', 'Complaint status updated successfully');
    }

    /**
     * Add note to complaint (Admin/Petugas)
     */
    public function addNote(Request $request, $id)
    {

        $request->validate([
            'catatan' => 'required|string|min:5',
        ]);

        $pengaduan = Pengaduan::findOrFail($id);

        CatatanPengaduan::create([
            'pengaduan_id' => $pengaduan->id,
            'user_id' => Auth::id(),
            'catatan' => $request->catatan,
        ]);

        return back()->with('success', 'Note added successfully');
    }

    /**
     * Display user's own complaints
     */
    public function myComplaints()
    {
        $pengaduan = Pengaduan::with(['petugas', 'catatanPengaduan.user'])
            ->byUser(Auth::id())
            ->latest()
            ->paginate(15);

        return Inertia::render('user/pengaduan/my-complaints', [
            'pengaduan' => $pengaduan,
        ]);
    }

    /**
     * Store a new complaint (User)
     */
    public function store(Request $request)
    {
        $request->validate([
            'judul' => 'required|string|max:255',
            'deskripsi' => 'required|string|min:20',
            'lokasi' => 'required|string|max:255',
            'jenis_sarpras' => 'required|string|max:255',
            'foto' => 'nullable|image|max:5120', // 5MB max
        ]);

        DB::transaction(function () use ($request) {
            // Handle photo upload
            $fotoPath = null;
            if ($request->hasFile('foto')) {
                $fotoPath = $request->file('foto')->store('pengaduan', 'public');
            }

            $pengaduan = Pengaduan::create([
                'user_id' => Auth::id(),
                'judul' => $request->judul,
                'deskripsi' => $request->deskripsi,
                'lokasi' => $request->lokasi,
                'jenis_sarpras' => $request->jenis_sarpras,
                'foto_url' => $fotoPath,
                'status' => Pengaduan::STATUS_BARU,
            ]);

            // Log activity
            ActivityLogService::logPengaduanCreated($pengaduan);
        });

        return back()->with('success', 'Complaint submitted successfully');
    }

    /**
     * Display user's own complaint detail
     */
    public function showMine($id)
    {
        $pengaduan = Pengaduan::with(['petugas', 'catatanPengaduan.user'])
            ->where('user_id', Auth::id())
            ->findOrFail($id);

        return Inertia::render('user/pengaduan/show', [
            'pengaduan' => $pengaduan,
        ]);
    }
}
