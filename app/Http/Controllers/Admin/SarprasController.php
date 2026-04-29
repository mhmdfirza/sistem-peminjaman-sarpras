<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use App\Models\Lokasi;
use App\Models\Sarpras;
use App\Models\SarprasUnit;
use App\Services\MinioStorageService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class SarprasController extends Controller
{
    public function index(Request $request)
    {
        $query = Sarpras::with(['category', 'units', 'lokasi']);

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('nama', 'like', "%{$search}%")
                    ->orWhere('kode', 'like', "%{$search}%")
                    ->orWhere('merk_tipe', 'like', "%{$search}%");
            });
        }

        // Filter Category
        if ($request->filled('category_id') && $request->category_id !== 'all') {
            $query->where('category_id', $request->category_id);
        }

        // Filter Keterangan
        if ($request->filled('keterangan') && $request->keterangan !== 'all') {
            $query->where('keterangan', $request->keterangan);
        }

        // Filter Status (via Units)
        if ($request->filled('status') && $request->status !== 'all') {
            $query->whereHas('units', function ($q) use ($request) {
                $q->where('status', $request->status);
            });
        }

        // Filter based on User Location (Petugas)
        $query->forPetugas(Auth::user());

        $sarpras = $query->latest()
            ->withCount('units')
            ->paginate(10)
            ->withQueryString();

        $sarpras->getCollection()->transform(function ($item) {
            $item->jumlah_stok = $item->units_count;
            return $item;
        });

        // Dropdowns data - Cached for 1 hour
        $categories = \Illuminate\Support\Facades\Cache::remember('categories_list', 3600, function () {
            return \App\Models\Category::select('id', 'nama_kategori')->orderBy('nama_kategori')->get();
        });

        $locations = \Illuminate\Support\Facades\Cache::remember('locations_list', 3600, function () {
            return Lokasi::select('id', 'nama_lokasi')->get();
        });

        return Inertia::render('admin/sarpras/index', [
            'sarpras' => $sarpras,
            'categories' => $categories,
            'locations' => $locations,
            'filters' => $request->only(['search', 'category_id', 'keterangan', 'status']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'kode' => 'required|string|unique:sarpras,kode',
            'nama' => 'required|string|max:255',
            'category_id' => 'nullable|exists:categories,id',
            'merk_tipe' => 'nullable|string|max:255',
            'spesifikasi' => 'nullable|string',
            'keterangan' => 'required|in:asset,consumable',
            'frekuensi_maintenance' => 'nullable|integer|min:0',
            'image' => 'nullable|image|max:2048',
            // Fields for initial unit creation
            'jumlah_stok' => 'nullable|integer|min:0',
            'lokasi_id' => 'nullable|exists:lokasi,id',
            'kondisi_saat_ini' => 'nullable|string',
            'status' => 'nullable|string',
        ]);

        if ($request->hasFile('image')) {
            $storageService = new MinioStorageService();
            $category = \App\Models\Category::find($validated['category_id']);
            $validated['image'] = $storageService->uploadSarprasImage($request->file('image'), $category?->nama_kategori);
        }

        $sarpras = Sarpras::create($validated);

        if (!empty($request->jumlah_stok) && $request->jumlah_stok > 0 && !empty($request->lokasi_id)) {
            $this->generateUnits($sarpras, $request->jumlah_stok, [
                'lokasi_id' => $request->lokasi_id,
                'kondisi' => strtolower($request->kondisi_saat_ini ?? 'baik'),
                'status' => $request->status ?? 'tersedia',
                'tanggal_perolehan' => now(),
            ]);
        }

        return redirect()->back()->with('success', 'Master barang berhasil ditambahkan.');
    }

    public function update(Request $request, Sarpras $sarpras)
    {
        $validated = $request->validate([
            'kode' => 'required|string|unique:sarpras,kode,' . $sarpras->id,
            'nama' => 'required|string|max:255',
            'category_id' => 'nullable|exists:categories,id',
            'merk_tipe' => 'nullable|string|max:255',
            'spesifikasi' => 'nullable|string',
            'keterangan' => 'required|in:asset,consumable',
            'frekuensi_maintenance' => 'nullable|integer|min:0',
            'image' => 'nullable|image|max:2048',
            'tambah_stok' => 'nullable|integer|min:0',
            'lokasi_id' => 'nullable|exists:lokasi,id', // For new tokens
            'kondisi_saat_ini' => 'nullable|string',
            'status' => 'nullable|string',
        ]);

        if ($request->hasFile('image')) {
            $storageService = new MinioStorageService();
            if ($sarpras->image) {
                $storageService->deleteImage($sarpras->image);
            }
            $category = \App\Models\Category::find($validated['category_id']);
            $validated['image'] = $storageService->uploadSarprasImage($request->file('image'), $category?->nama_kategori);
        }

        $sarpras->update($validated);

        if (!empty($request->tambah_stok) && $request->tambah_stok > 0 && !empty($request->lokasi_id)) {
            $this->generateUnits($sarpras, $request->tambah_stok, [
                'lokasi_id' => $request->lokasi_id,
                'kondisi' => strtolower($request->kondisi_saat_ini ?? 'baik'),
                'status' => $request->status ?? 'tersedia',
                'tanggal_perolehan' => now(),
            ]);
        }

        return redirect()->back()->with('success', 'Master barang berhasil diperbarui.');
    }

    public function destroy(Sarpras $sarpras)
    {
        if ($sarpras->units()->count() > 0) {
            return back()->withErrors(['message' => 'Tidak dapat menghapus item master karena masih ada unit inventaris yang terdaftar.']);
        }

        $sarpras->delete();

        return redirect()->back()->with('success', 'Master barang berhasil dihapus.');
    }

    // --- UNIT MANAGEMENT ---

    public function getItems(Request $request, Sarpras $sarpras)
    {
        $query = \App\Models\SarprasUnit::with('lokasi')->where('sarpras_id', $sarpras->id);

        if ($request->status === 'deleted') {
            $query->onlyTrashed();
        }

        return response()->json([
            'items' => $query->orderBy('kode_inventaris')->get()
        ]);
    }

    public function storeItem(Request $request, Sarpras $sarpras)
    {
        $validated = $request->validate([
            'kode_inventaris' => 'required|string|unique:sarpras_units,kode_inventaris',
            'lokasi_id' => 'required|exists:lokasi,id',
            'kondisi' => 'required|in:baik,rusak_ringan,rusak_berat',
            'status' => 'required|in:available,on_loan,maintenance,inactive',
            'tanggal_perolehan' => 'nullable|date',
            'sumber_dana' => 'nullable|string',
            'harga_perolehan' => 'nullable|numeric',
            'catatan' => 'nullable|string',
        ]);

        $validated['sarpras_id'] = $sarpras->id;

        \App\Models\SarprasUnit::create($validated);

        return back()->with('success', 'Unit inventaris berhasil ditambahkan.');
    }

    /**
     * Algorithm to generate the next sequential unique code for a new physical unit.
     * Format: {KODE_SARPRAS}-{SEQUENCE_NUMBER} (e.g., LAP-001)
     */
    public function getNextItemCode(Sarpras $sarpras)
    {
        // 1. Find the latest existing unit to determine the starting sequence
        $latestUnit = \App\Models\SarprasUnit::where('sarpras_id', $sarpras->id)
            ->where('kode_inventaris', 'like', $sarpras->kode . '-%')
            ->orderByRaw('LENGTH(kode_inventaris) DESC')
            ->orderBy('kode_inventaris', 'desc')
            ->first();

        if (!$latestUnit) {
            $nextCode = $sarpras->kode . '-001';
        } else {
            // 2. Extract the numeric suffix and increment it
            // Handles variable formats safely by exploding by '-' and taking the last segment
            $parts = explode('-', $latestUnit->kode_inventaris);
            $lastPart = end($parts);

            if (is_numeric($lastPart)) {
                $nextNumber = intval($lastPart) + 1;
                $nextCode = $sarpras->kode . '-' . str_pad($nextNumber, 3, '0', STR_PAD_LEFT);
            } else {
                // Fallback if existing codes don't match the expected numeric format
                $nextCode = $sarpras->kode . '-' . str_pad($sarpras->units()->count() + 1, 3, '0', STR_PAD_LEFT);
            }
        }

        // 3. Collision avoidance loop
        // Ensure absolute uniqueness just in case a record was manually deleted or modified.
        while (\App\Models\SarprasUnit::where('kode_inventaris', $nextCode)->exists()) {
            $parts = explode('-', $nextCode);
            $lastPart = end($parts);
            if (is_numeric($lastPart)) {
                $nextNumber = intval($lastPart) + 1;
                array_pop($parts);
                $nextCode = implode('-', $parts) . '-' . str_pad($nextNumber, 3, '0', STR_PAD_LEFT);
            } else {
                $nextCode = $nextCode . '-1'; // Code 911 fallback
            }
        }

        return response()->json(['next_code' => $nextCode]);
    }

    public function bulkStoreItems(Request $request, Sarpras $sarpras)
    {
        $validated = $request->validate([
            'prefix' => 'required|string|max:50',
            'start_number' => 'required|integer|min:1',
            'quantity' => 'required|integer|min:1|max:100',
            'lokasi_id' => 'required|exists:lokasi,id',
            'kondisi' => 'required|in:baik,rusak_ringan,rusak_berat',
            'status' => 'required|in:available,on_loan,maintenance,inactive',
            'tanggal_perolehan' => 'nullable|date',
        ]);

        DB::transaction(function () use ($validated, $sarpras) {
            for ($i = 0; $i < $validated['quantity']; $i++) {
                $number = $validated['start_number'] + $i;
                $code = $validated['prefix'] . str_pad($number, 3, '0', STR_PAD_LEFT);

                // Auto-retry if code exists? For simplicity, we fail if validation fails during creation
                \App\Models\SarprasUnit::create([
                    'sarpras_id' => $sarpras->id,
                    'kode_inventaris' => $code,
                    'lokasi_id' => $validated['lokasi_id'],
                    'kondisi' => $validated['kondisi'],
                    'status' => $validated['status'],
                    'tanggal_perolehan' => $validated['tanggal_perolehan'],
                ]);
            }
        });

        return back()->with('success', $validated['quantity'] . ' unit inventaris berhasil ditambahkan secara massal.');
    }

    public function updateItem(Request $request, $itemId)
    {
        $unit = \App\Models\SarprasUnit::withTrashed()->findOrFail($itemId);

        $validated = $request->validate([
            'kode_inventaris' => 'required|string|unique:sarpras_units,kode_inventaris,' . $unit->id,
            'lokasi_id' => 'required|exists:lokasi,id',
            'kondisi' => 'required|in:baik,rusak_ringan,rusak_berat',
            'status' => 'required|in:available,on_loan,maintenance,inactive',
            'tanggal_perolehan' => 'nullable|date',
            'sumber_dana' => 'nullable|string',
            'harga_perolehan' => 'nullable|numeric',
            'catatan' => 'nullable|string',
        ]);

        $unit->update($validated);

        return back()->with('success', 'Unit inventaris berhasil diperbarui.');
    }

    public function destroyItem($itemId)
    {
        $unit = \App\Models\SarprasUnit::findOrFail($itemId);
        $unit->delete();

        return back()->with('success', 'Unit inventaris berhasil dihapus.');
    }

    public function restoreItem($itemId)
    {
        $unit = \App\Models\SarprasUnit::withTrashed()->findOrFail($itemId);
        $unit->restore();

        return back()->with('success', 'Unit inventaris berhasil dipulihkan.');
    }

    public function generateUnitQR($itemId)
    {
        $unit = \App\Models\SarprasUnit::with('sarpras')->findOrFail($itemId);

        // Uses token system from QrCode model for consistency
        $qrRecord = \App\Models\QrCode::where('reference_type', 'sarpras_unit')
            ->where('reference_id', $unit->id)
            ->where('is_active', true)
            ->first();

        if (!$qrRecord) {
            $qrRecord = \App\Models\QrCode::create([
                'reference_type' => 'sarpras_unit',
                'reference_id' => $unit->id,
                'qr_type' => 'static',
                'token' => Str::random(32),
                'is_active' => true,
            ]);
        }

        return Inertia::render('admin/sarpras/unit-qr', [
            'unit' => $unit,
            'token' => $qrRecord->token,
        ]);
    }

    // --- BULK ITEM OPERATIONS ---

    public function bulkDeleteItems(Request $request)
    {
        $request->validate([
            'unit_ids' => 'required|array',
            'unit_ids.*' => 'exists:sarpras_units,id',
        ]);

        $count = count($request->unit_ids);
        \App\Models\SarprasUnit::whereIn('id', $request->unit_ids)->delete();

        return back()->with('success', "$count unit berhasil dihapus.");
    }

    public function bulkUpdateItems(Request $request)
    {
        $request->validate([
            'unit_ids' => 'required|array',
            'unit_ids.*' => 'exists:sarpras_units,id',
            'action' => 'required|in:condition,status,location',
            'value' => 'required',
        ]);

        $field = match ($request->action) {
            'condition' => 'kondisi',
            'status' => 'status',
            'location' => 'lokasi_id',
        };

        $value = $request->value;
        // dd($request->all(), $field, $value);

        // Validation for specific fields
        if ($request->action === 'condition' && !in_array($value, ['baik', 'rusak_ringan', 'rusak_berat'])) {
            return back()->withErrors(['value' => 'Invalid condition value']);
        }
        if ($request->action === 'status' && !in_array($value, ['available', 'on_loan', 'maintenance', 'inactive'])) {
            return back()->withErrors(['value' => 'Invalid status value']);
        }

        \App\Models\SarprasUnit::whereIn('id', $request->unit_ids)->update([
            $field => $value
        ]);

        return back()->with('success', "Unit berhasil diperbarui.");
    }

    /**
     * Core logic for automatically generating multiple physical units (SarprasUnit)
     * when a new master item is created or stock is added.
     * 
     * @param Sarpras $sarpras The master item model
     * @param int $quantity How many units to create
     * @param array $attributes Default attributes (location, condition, status)
     */
    private function generateUnits(Sarpras $sarpras, int $quantity, array $attributes)
    {
        // Find the latest unit to determine the starting sequence number
        $latestUnit = \App\Models\SarprasUnit::where('sarpras_id', $sarpras->id)
            ->where('kode_inventaris', 'like', $sarpras->kode . '-%')
            ->orderByRaw('LENGTH(kode_inventaris) DESC')
            ->orderBy('kode_inventaris', 'desc')
            ->first();

        $startNumber = 1;

        if ($latestUnit) {
            $parts = explode('-', $latestUnit->kode_inventaris);
            $lastPart = end($parts);
            if (is_numeric($lastPart)) {
                $startNumber = intval($lastPart) + 1;
            } else {
                // Fallback if odd format
                $startNumber = $sarpras->units()->count() + 1;
            }
        }

        // Wrap in transaction to ensure either all units are created or none
        DB::transaction(function () use ($sarpras, $quantity, $attributes, $startNumber) {
            for ($i = 0; $i < $quantity; $i++) {
                // Generate sequential unique inventory code
                $currentNumber = $startNumber + $i;
                $code = $sarpras->kode . '-' . str_pad($currentNumber, 3, '0', STR_PAD_LEFT);

                // Auto-calculate the next scheduled maintenance date if a frequency is set
                $nextMaintenance = null;
                if ($sarpras->frekuensi_maintenance > 0) {
                    $nextMaintenance = now()->addDays($sarpras->frekuensi_maintenance);
                }

                \App\Models\SarprasUnit::create([
                    'sarpras_id' => $sarpras->id,
                    'kode_inventaris' => $code,
                    'lokasi_id' => $attributes['lokasi_id'],
                    'kondisi' => $attributes['kondisi'],
                    'status' => $attributes['status'] === 'tersedia' ? 'available' : ($attributes['status'] === 'dipinjam' ? 'on_loan' : 'maintenance'),
                    'tanggal_perolehan' => $attributes['tanggal_perolehan'],
                    'tanggal_maintenance' => $nextMaintenance,
                ]);
            }
        });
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
}

