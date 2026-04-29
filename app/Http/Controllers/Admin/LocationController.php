<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Departemen;
use App\Models\Lokasi;
use App\Models\Sarpras;
use App\Models\SarprasUnit;
use App\Models\ActivityLog;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class LocationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        // 1. Get all Locations for the selector
        // If searching or filtering trash, don't cache or bypass cache
        if ($request->has('status') || $request->has('search')) {
            $locationsQuery = Lokasi::select('id', 'nama_lokasi', 'deleted_at')->orderBy('nama_lokasi');
            if ($request->input('status') === 'deleted') {
                $locationsQuery->onlyTrashed();
            }
            $allLocations = $locationsQuery->get();
        } else {
            $allLocations = \Illuminate\Support\Facades\Cache::remember('locations_full_list', 3600, function () {
                return Lokasi::select('id', 'nama_lokasi', 'deleted_at')->orderBy('nama_lokasi')->get();
            });
        }

        // 2. Determine active Location (Filter or Default)
        $activeLocationId = $request->input('location_id');
        if (!$activeLocationId && $allLocations->isNotEmpty()) {
            $activeLocationId = $allLocations->first()->id;
        }

        $rooms = [];
        $unassignedItems = [];
        $activeLocation = null;

        if ($activeLocationId) {
            $activeLocation = Lokasi::withTrashed()->find($activeLocationId);

            // 3. Fetch "Rooms" (Units with category 'Ruangan') in this Location
            // Load their children (Items inside the room)
            $rooms = SarprasUnit::where('lokasi_id', $activeLocationId)
                ->whereHas('sarpras.category', function ($q) {
                    $q->where('nama_kategori', 'Ruangan');
                })
                ->with([
                    'sarpras',
                    'sarpras.category',
                    'children' => function ($q) {
                        $q->with(['sarpras', 'sarpras.category']);
                    }
                ])
                ->get();

            // 4. Fetch "Unassigned" Items (Items in this Location but NO parent, and NOT Rooms themselves)
            $unassignedItems = SarprasUnit::where('lokasi_id', $activeLocationId)
                ->whereNull('parent_id')
                ->whereDoesntHave('sarpras.category', function ($q) {
                    $q->where('nama_kategori', 'Ruangan');
                })
                ->with(['sarpras', 'sarpras.category'])
                ->get();
        }

        $departments = \Illuminate\Support\Facades\Cache::remember('departments_list', 3600, function () {
            return Departemen::select('id', 'nama_departemen')->get();
        });

        return Inertia::render('admin/sarpras/locations', [
            'locations' => $allLocations, // List for selector
            'activeLocation' => $activeLocation,
            'rooms' => $rooms, // Columns
            'unassignedItems' => $unassignedItems, // Extra Column or Bin
            'departments' => $departments,
            'filters' => $request->only(['search', 'location_id', 'status']),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // CRUD for Building/Location (not Room-Items)
        $validated = $request->validate([
            'nama_lokasi' => 'required|string|max:255',
            'departemen_id' => 'required|exists:departemen,id',
            'jam_operasional_buka' => 'nullable|date_format:H:i',
            'jam_operasional_tutup' => 'nullable|date_format:H:i',
            'durasi_pinjam_max_hari' => 'nullable|integer|min:1',
        ]);

        Lokasi::create($validated);

        return redirect()->back()->with('success', 'Lokasi berhasil ditambahkan.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Lokasi $location)
    {
        $validated = $request->validate([
            'nama_lokasi' => 'required|string|max:255',
            'departemen_id' => 'required|exists:departemen,id',
            'jam_operasional_buka' => 'nullable|date_format:H:i',
            'jam_operasional_tutup' => 'nullable|date_format:H:i',
            'durasi_pinjam_max_hari' => 'nullable|integer|min:1',
        ]);

        $location->update($validated);

        return redirect()->back()->with('success', 'Lokasi berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Lokasi $location)
    {
        // Check if location has units
        if ($location->sarprasUnits()->count() > 0) {
            return redirect()->back()->with('error', 'Tidak dapat menghapus lokasi yang memiliki barang sarpras.');
        }

        $location->delete();

        return redirect()->back()->with('success', 'Lokasi berhasil dihapus.');
    }

    /**
     * Restore a soft-deleted location
     */
    public function restore($id)
    {
        $location = Lokasi::withTrashed()->findOrFail($id);
        $location->restore();

        return redirect()->back()->with('success', 'Lokasi berhasil dipulihkan.');
    }

    /**
     * Permanently delete a location
     */
    public function forceDestroy($id)
    {
        $location = Lokasi::withTrashed()->findOrFail($id);

        // Check if location has units
        if ($location->sarprasUnits()->count() > 0) {
            return redirect()->back()->with('error', 'Tidak dapat menghapus permanen lokasi yang memiliki barang sarpras.');
        }

        $location->forceDelete();

        return redirect()->back()->with('success', 'Lokasi berhasil dihapus secara permanen.');
    }

    public function moveItems(Request $request)
    {
        // Moves items INTO a Room (update parent_id)
        // Or moves items to "Unassigned" (parent_id = null)
        $validated = $request->validate([
            'moves' => 'required|array', // Array of { id: itemId, target_id: roomId (or null) }
            'moves.*.id' => 'required|exists:sarpras_units,id',
            'moves.*.target_id' => 'nullable|exists:sarpras_units,id', // target_id is the Room Item ID
            'active_location_id' => 'required|exists:lokasi,id' // Ensure we stay in same location for now
        ]);

        $movedCount = 0;

        DB::transaction(function () use ($validated, &$movedCount) {
            foreach ($validated['moves'] as $move) {
                $item = SarprasUnit::find($move['id']);

                // Security/Logic check: 
                // 1. Item must belong to current location (for now)

                if ($item->lokasi_id != $validated['active_location_id']) {
                    // Start of logic for moving between locations?
                    // For now, skip if unrelated location
                    continue;
                }

                $targetId = $move['target_id'];

                // Update parent_id
                if ($item->parent_id != $targetId) {
                    $item->update(['parent_id' => $targetId]);
                    $movedCount++;
                }
            }

            if ($movedCount > 0) {
                ActivityLog::create([
                    'user_id' => Auth::id(),
                    'aksi' => 'Move Items',
                    'deskripsi' => "Moved $movedCount items to new room assignments.",
                    'timestamp' => now(),
                ]);
            }
        });

        return back()->with('success', "Berhasil memindahkan $movedCount item.");
    }
}
