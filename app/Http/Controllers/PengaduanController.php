<?php

namespace App\Http\Controllers;

use App\Models\Departemen;
use App\Models\Pengaduan;
use App\Models\PengaduanKomentar;
use App\Models\Sarpras;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class PengaduanController extends Controller
{
    /**
     * Display a listing of complaints.
     */
    public function index(Request $request)
    {
        $user = Auth::user();

        $query = Pengaduan::with(['user:id,name', 'departemen:id,nama_departemen', 'barang:id,nama', 'petugas:id,name']);

        // --- Authorization & Data Visibility Scope ---
        // 1. User: Can only see their own submitted complaints
        if ($user->role === 'user') {
            $query->where('user_id', $user->id);
        } 
        // 2. Petugas: Can see complaints routed to their department (via Lokasi Tugas) 
        //             OR complaints explicitly assigned to them by an Admin.
        elseif ($user->role === 'petugas') {
            if ($user->lokasiTugas) {
                $departemenId = $user->lokasiTugas->departemen_id;
                $query->where(function ($q) use ($departemenId, $user) {
                    $q->where('departemen_id', $departemenId)
                        ->orWhere('petugas_id', $user->id);
                });
            } else {
                // Failsafe: If a petugas lacks a specific location assignment, 
                // restrict them to only viewing explicitly assigned complaints.
                $query->where('petugas_id', $user->id);
            }
        }
        // 3. Admin: Sees all complaints (No restrictions applied)

        // --- Dynamic Filtering ---
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }
        if ($request->filled('departemen_id') && ($user->role === 'admin')) {
            $query->where('departemen_id', $request->departemen_id);
        }

        $pengaduan = $query->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Pengaduan/Index', [
            'pengaduans' => $pengaduan,
            'filters' => $request->only(['status', 'departemen_id']),
            'can' => [
                'create_pengaduan' => $user->role === 'user',
            ],
            'departemens' => Departemen::select('id', 'nama_departemen')->get(), // For filters
        ]);
    }

    /**
     * Show the form for creating a new complaint.
     */
    public function create()
    {
        // Only users can create complaints? Requirement: "Pengajuan Pengaduan oleh User"
        // But maybe admin/petugas creates on behalf? Let's assume User primarily.
        // If strict, enforce role check.

        return Inertia::render('Pengaduan/Create', [
            'departemens' => Departemen::with('lokasi')->get(), // Should probably simplify this for selection
            // Sarpras list might be huge if loaded all. Better to fetch via API dependent on location/dept?
            // Requirement: "Pilihan departemen yang dituju... Barang yang diadukan (pilih dari master barang)"
            // Simplest approach: Load all Sarpras or use an AsyncSelect endpoint.
            // For MVP, limit or assume reasonable size, or pass a route for async searching.
            // I'll pass all for now, assuming not millions of items yet. 
            // Optimally: Select Dept -> Select Lokasi -> Select Item.
            'items' => Sarpras::select('id', 'nama', 'merk_tipe', 'kode', 'lokasi_id')
                ->with('lokasi:id,nama_lokasi')
                ->get()
                ->map(function ($item) {
                    return [
                        'value' => $item->id,
                        'label' => "{$item->nama} (" . ($item->merk_tipe ? $item->merk_tipe . ' - ' : '') . $item->kode . ") - " . ($item->lokasi ? $item->lokasi->nama_lokasi : 'No Loc'),
                        'lokasi_id' => $item->lokasi_id // For filtering frontend side if needed
                    ];
                }),
            'departemens_list' => Departemen::select('id', 'nama_departemen')->get()->map(function ($dept) {
                return ['value' => $dept->id, 'label' => $dept->nama_departemen];
            }),
        ]);
    }

    /**
     * Store a newly created complaint in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'judul' => 'required|string|max:255',
            'deskripsi' => 'required|string',
            'departemen_id' => 'required|exists:departemen,id',
            'barang_id' => 'required|exists:sarpras,id',
            'lokasi' => 'required|string|max:255', // Location of incident/item
            'image' => 'nullable|image|max:2048', // 2MB max
        ]);

        $validated['user_id'] = Auth::id();
        $validated['status'] = Pengaduan::STATUS_OPEN;
        $validated['progress'] = []; // Empty array for new complaints


        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('pengaduan-images', 'public');
            $validated['image'] = $path;
        }

        Pengaduan::create($validated);

        return redirect()->route('pengaduan.index')->with('success', 'Pengaduan berhasil diajukan.');
    }

    /**
     * Display the specified complaint.
     */
    public function show(Pengaduan $pengaduan)
    {
        $user = Auth::user();

        // Access check
        if ($user->role === 'user' && $pengaduan->user_id !== $user->id) {
            abort(403, 'Unauthorized access to this complaint.');
        }
        if ($user->role === 'petugas') {
            $deptId = $user->lokasiTugas->departemen_id ?? null;
            if ($deptId !== $pengaduan->departemen_id && $pengaduan->petugas_id !== $user->id) {
                abort(403, 'Unauthorized access to this complaint.');
            }
        }

        $pengaduan->load(['user', 'departemen', 'barang', 'petugas', 'komentar.user']);

        $petugasList = [];
        if ($user->role === 'admin') {
            $petugasList = \App\Models\User::where('role', 'petugas')->select('id', 'name')->get();
        }

        return Inertia::render('Pengaduan/Show', [
            'pengaduan' => $pengaduan,
            'can' => [
                'update_status' => in_array($user->role, ['admin', 'petugas']),
                'assign_petugas' => $user->role === 'admin',
                'add_comment' => true, // Everyone authorized can comment
            ],
            'petugasList' => $petugasList,
        ]);
    }

    /**
     * Update the specified complaint in storage.
     */
    public function update(Request $request, Pengaduan $pengaduan)
    {
        $user = Auth::user();

        // Authorization
        if (!in_array($user->role, ['admin', 'petugas'])) {
            abort(403, 'Only admin or petugas can update complaint status.');
        }

        // Petugas check scope
        if ($user->role === 'petugas') {
            $deptId = $user->lokasiTugas->departemen_id ?? null;
            if ($deptId !== $pengaduan->departemen_id && $pengaduan->petugas_id !== $user->id) {
                abort(403, 'You cannot update this complaint.');
            }
        }

        $validated = $request->validate([
            'status' => 'sometimes|string|in:open,in_progress,waiting,resolved,closed',
            'petugas_id' => 'sometimes|nullable|exists:users,id',
            'tanggal_pengerjaan' => 'sometimes|date',
            'kondisi_barang' => 'sometimes|string|in:baik,rusak_ringan,rusak_berat,hilang',
        ]);

        // --- Audit & Traceability ---
        // Instead of keeping a complex JSON array of progress, we automatically 
        // generate a [SYSTEM] comment in the PengaduanKomentar thread. 
        // This provides a linear, readable timeline of state changes for users.
        $logMessage = "[SYSTEM] Progress Update:";
        $hasUpdate = false;

        if (isset($validated['tanggal_pengerjaan'])) {
            $logMessage .= " \n- Tanggal: {$validated['tanggal_pengerjaan']}";
            $hasUpdate = true;
        }

        if (isset($validated['status']) && $validated['status'] !== $pengaduan->status) {
            $logMessage .= " \n- Status: '{$pengaduan->status}' -> '{$validated['status']}'";
            $hasUpdate = true;
        }

        if (isset($validated['kondisi_barang'])) {
            $oldKondisi = $pengaduan->barang ? $pengaduan->barang->kondisi_saat_ini : 'unknown';
            if ($validated['kondisi_barang'] !== $oldKondisi) {
                $logMessage .= " \n- Kondisi Barang: '{$oldKondisi}' -> '{$validated['kondisi_barang']}'";
                $hasUpdate = true;

                // Automatically synchronize the actual Sarpras item condition 
                // when it is updated via the complaint resolution workflow.
                if ($pengaduan->barang) {
                    $pengaduan->barang->update([
                        'kondisi_saat_ini' => $validated['kondisi_barang']
                    ]);
                }
            }
        }

        if (isset($validated['petugas_id']) && $validated['petugas_id'] != $pengaduan->petugas_id) {
            $newPetugas = \App\Models\User::find($validated['petugas_id']);
            $petugasName = $newPetugas ? $newPetugas->name : 'Unassigned';
            $logMessage .= " \n- Petugas: " . ($pengaduan->petugas ? $pengaduan->petugas->name : 'None') . " -> {$petugasName}";
            $hasUpdate = true;
        }

        // Only insert the comment if actual changes were detected
        if ($hasUpdate) {
            PengaduanKomentar::create([
                'pengaduan_id' => $pengaduan->id,
                'user_id' => $user->id,
                'isi_komentar' => $logMessage
            ]);
        }

        $pengaduan->update($validated);

        return back()->with('success', 'Pengaduan updated successfully.');
    }

    /**
     * Remove the specified complaint from storage.
     */
    public function destroy(Pengaduan $pengaduan)
    {
        // Admin only
        if (Auth::user()->role !== 'admin') {
            abort(403);
        }

        // Delete image?
        if ($pengaduan->image) {
            Storage::disk('public')->delete($pengaduan->image);
        }

        $pengaduan->delete();

        return redirect()->route('pengaduan.index')->with('success', 'Pengaduan deleted successfully.');
    }
}
