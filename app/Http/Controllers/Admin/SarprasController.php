<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Lokasi;
use App\Models\Sarpras;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class SarprasController extends Controller
{
    public function index(Request $request)
    {
        // We group by name to show "Products", ignoring differences in code/id/image for the grouping.
        // We select the Max ID to use as a key, and count(*) as total items.
        // Also take the FIRST category that matches the name group (they should be uniform).
        $query = Sarpras::select(
            'nama',
            'kategori',
            DB::raw('count(*) as total'),
            DB::raw('max(id) as id') // Representative ID
        )
            ->groupBy('nama', 'kategori');

        // Search
        if ($request->has('search') && $request->search) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                // Since we group by name, simple where is fine for name/category
                $q->where('nama', 'like', "%{$search}%")
                    ->orWhere('kategori', 'like', "%{$search}%")
                    // Searching by specific code is harder with GroupBy unless we join or use HAVING
                    // For now, let's assume search works on the grouped fields or we search ALL rows then group.
                    ->orWhere('kode', 'like', "%{$search}%");
            });
        }

        // Filter Location (If any item in the group is at location? Or all?)
        // Assuming products are usually stored in one location or we filter *before* grouping.
        if ($request->has('lokasi') && $request->lokasi && $request->lokasi !== 'all') {
            $query->where('lokasi_id', $request->lokasi);
        }

        // Filter Category
        if ($request->has('kategori') && $request->kategori && $request->kategori !== 'all') {
            $query->where('kategori', $request->kategori);
        }

        // Filter Condition: If filter is on, we only show groups that HAVE items in that condition?
        // Or we filtering items.
        // This is complex for index. Let's simplify: Index shows Products regardless of condition mix.
        // But if user filters "Rusak", maybe they want to see Products that HAVE broken items.
        if ($request->has('kondisi') && $request->kondisi && $request->kondisi !== 'all') {
            $query->where('kondisi_saat_ini', $request->kondisi);
        }

        // Sort
        $sort = $request->input('sort', 'created_at');
        // If sorting by created_at, we need an aggregate like MAX(created_at)
        if ($sort === 'created_at') {
            $query->orderBy(DB::raw('max(created_at)'), $request->input('direction', 'desc'));
        } else {
            $query->orderBy($sort, $request->input('direction', 'desc'));
        }

        $sarpras = $query->paginate(10)->withQueryString();

        $sarpras->getCollection()->transform(function ($item) {
            $item->items_count = $item->total;
            return $item;
        });

        // Optimization: Cache locations and categories for dropdowns (1 hour)
        $locations = \Illuminate\Support\Facades\Cache::remember('locations_list', 3600, function () {
            return Lokasi::select('id', 'nama_lokasi')->get();
        });

        // Use Category model if available, otherwise fallback to Sarpras distinct
        $categories = \Illuminate\Support\Facades\Cache::remember('categories_list', 3600, function () {
            return \App\Models\Category::select('nama')->orderBy('nama')->get()->pluck('nama');
        });

        return Inertia::render('admin/sarpras/index', [
            'sarpras' => $sarpras,
            'locations' => $locations,
            'categories' => $categories,
            'filters' => $request->only(['search', 'lokasi', 'kategori', 'kondisi', 'sort', 'direction']),
        ]);
    }

    public function store(Request $request)
    {
        // Create the FIRST item of a Product group
        $request->validate([
            'kode' => 'required|string|unique:sarpras,kode',
            'nama' => 'required|string|max:255',
            'kategori' => 'required|string|max:255',
            'lokasi_id' => 'required|exists:lokasi,id',
            'jumlah_stok' => 'nullable|integer|min:1',
            'kondisi_saat_ini' => 'required|string',
            'status' => 'required|in:tersedia,dipinjam,maintenance',
            'catatan' => 'nullable|string',
            'image' => 'nullable|image|max:2048',
        ]);

        DB::transaction(function () use ($request) {
            $data = $request->all();
            // $data['jumlah_stok'] = 1; // Removed force 1 per row to allow bulk items
            if (!isset($data['jumlah_stok'])) {
                $data['jumlah_stok'] = 1;
            }

            if ($request->hasFile('image')) {
                $data['image'] = $request->file('image')->store('sarpras/images', 'public');
            }

            $sarpras = Sarpras::create($data);

            $this->logActivity('Created sarpras: ' . $sarpras->nama);
        });

        return redirect()->back()->with('success', 'Data sarpras berhasil ditambahkan.');
    }

    // UPDATE in Index is mostly for the Representative Item, but usually we don't edit "Product" there if we have distinct items.
    // We can allow renaming ALL items of that name? That's dangerous.
    // Let's assume Update on Index updates the SPECIFIC item clicked (the Max ID one), 
    // BUT user should probably use Detail Sheet to edit specific items.
    // For now, let's keep basic update for single item reference.
    public function update(Request $request, Sarpras $sarpras)
    {
        $request->validate([
            'kode' => 'required|string|unique:sarpras,kode,' . $sarpras->id,
            'nama' => 'required|string|max:255',
            'kategori' => 'required|string|max:255',
            'lokasi_id' => 'required|exists:lokasi,id',
            'jumlah_stok' => 'nullable|integer|min:1',
            'kondisi_saat_ini' => 'required|string',
            'status' => 'required|in:tersedia,dipinjam,maintenance',
            'catatan' => 'nullable|string',
            'image' => 'nullable|image|max:2048',
        ]);

        DB::transaction(function () use ($request, $sarpras) {
            $data = $request->all();

            if ($request->hasFile('image')) {
                if ($sarpras->image) {
                    Storage::disk('public')->delete($sarpras->image);
                }
                $data['image'] = $request->file('image')->store('sarpras/images', 'public');
            }

            if (!isset($data['jumlah_stok']) && !$sarpras->jumlah_stok) {
                $data['jumlah_stok'] = 1;
            }

            $sarpras->update($data);

            $this->logActivity('Updated sarpras item: ' . $sarpras->kode);
        });

        return redirect()->back()->with('success', 'Data sarpras berhasil diperbarui.');
    }

    public function destroy(Sarpras $sarpras)
    {
        // Deleting from index -> Delete ALL items with this Name?
        // Or delete just this one?
        // "Hapus" usually implies deleting the product.
        // Let's delete ALL items with same name.
        $count = Sarpras::where('nama', $sarpras->nama)->delete();

        $this->logActivity('Deleted product group: ' . $sarpras->nama . " ($count items)");

        return redirect()->back()->with('success', 'Semua item sarpras berhasil dihapus.');
    }

    private function logActivity($description)
    {
        ActivityLog::create([
            'user_id' => Auth::id(),
            'aksi' => 'Manajemen Sarpras',
            'deskripsi' => $description,
            'timestamp' => now(),
        ]);
    }

    // --- ITEM MANAGEMENT (Refactored for Single Table) ---

    // Get all items sharing the same NAME as the reference item
    public function getItems(Request $request, Sarpras $sarpras)
    {
        $query = Sarpras::where('nama', $sarpras->nama);

        if ($request->status === 'deleted') {
            $query->onlyTrashed();
        }

        return response()->json([
            // Return mapped to match frontend expectation (id, kode_inventaris -> kode, kondisi -> kondisi_saat_ini)
            // Or easier: update frontend to use DB columns. Let's update frontend.
            'items' => $query->orderBy('created_at', 'desc')->get()
        ]);
    }

    public function storeItem(Request $request, Sarpras $sarpras)
    {
        // Create NEW item in Sarpras table, copying 'Product' attributes from grouping key
        $request->validate([
            'kode_inventaris' => 'required|string|unique:sarpras,kode', // Frontend sends 'kode_inventaris', map to 'kode'
            'kondisi' => 'required|in:Baik,Cacat,Rusak', // Frontend sends 'kondisi', map to 'kondisi_saat_ini'
            'tanggal_maintenance' => 'nullable|date',
            'image' => 'nullable|image|max:2048'
        ]);

        $data = [
            'nama' => $sarpras->nama,
            'kategori' => $sarpras->kategori,
            'lokasi_id' => $sarpras->lokasi_id,
            'status' => 'tersedia', // Default
            'jumlah_stok' => 1,
            'kode' => $request->kode_inventaris,
            'kondisi_saat_ini' => $request->kondisi,
            'tanggal_maintenance' => $request->tanggal_maintenance,
        ];

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('sarpras/images', 'public');
        }

        Sarpras::create($data);

        $this->logActivity('Added item to product group: ' . $sarpras->nama);

        return back()->with('success', 'Item berhasil ditambahkan.');
    }

    public function updateItem(Request $request, $itemId)
    {
        $item = Sarpras::withTrashed()->findOrFail($itemId);

        $request->validate([
            'kode_inventaris' => 'required|string|unique:sarpras,kode,' . $item->id,
            'kondisi' => 'required|in:Baik,Cacat,Rusak',
            'tanggal_maintenance' => 'nullable|date',
            'image' => 'nullable|image|max:2048'
        ]);

        $data = [
            'kode' => $request->kode_inventaris,
            'kondisi_saat_ini' => $request->kondisi,
            'tanggal_maintenance' => $request->tanggal_maintenance,
        ];

        if ($request->hasFile('image')) {
            if ($item->image) {
                Storage::disk('public')->delete($item->image);
            }
            $data['image'] = $request->file('image')->store('sarpras/images', 'public');
        }

        $item->update($data);

        $this->logActivity('Updated item code: ' . $item->kode);

        return back()->with('success', 'Item berhasil diperbarui.');
    }

    public function destroyItem($itemId)
    {
        $item = Sarpras::findOrFail($itemId);
        $item->delete();

        $this->logActivity('Deleted item: ' . $item->kode);

        return back()->with('success', 'Item berhasil dihapus.');
    }

    public function restoreItem($itemId)
    {
        $item = Sarpras::withTrashed()->findOrFail($itemId);
        $item->restore();

        $this->logActivity('Restored item: ' . $item->kode);

        return back()->with('success', 'Item berhasil dipulihkan.');
    }
}
