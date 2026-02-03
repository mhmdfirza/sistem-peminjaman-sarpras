<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Departemen;
use App\Models\Lokasi;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LocationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Lokasi::withCount('sarpras')->with('departemen');

        if ($request->has('search')) {
            $search = $request->search;
            $query->where('nama_lokasi', 'like', "%{$search}%");
        }

        $locations = $query->paginate(10)->withQueryString();
        $departments = \Illuminate\Support\Facades\Cache::remember('departments_list', 3600, function () {
            return Departemen::select('id', 'nama_departemen')->get();
        });

        return Inertia::render('admin/sarpras/locations', [
            'locations' => $locations,
            'departments' => $departments,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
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
        if ($location->sarpras()->count() > 0) {
            return redirect()->back()->with('error', 'Tidak dapat menghapus lokasi yang memiliki barang sarpras.');
        }

        $location->delete();

        return redirect()->back()->with('success', 'Lokasi berhasil dihapus.');
    }
}
