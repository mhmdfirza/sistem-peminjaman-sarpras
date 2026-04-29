<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Departemen;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DepartemenController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Typically not a standalone page, but API endpoint for getting list
        return response()->json(Departemen::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama_departemen' => 'required|string|max:255|unique:departemen,nama_departemen',
            'deskripsi' => 'nullable|string',
        ]);

        Departemen::create($validated);

        return back()->with('success', 'Departemen berhasil ditambahkan.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Departemen $departemen)
    {
        $validated = $request->validate([
            'nama_departemen' => 'required|string|max:255|unique:departemen,nama_departemen,' . $departemen->id,
            'deskripsi' => 'nullable|string',
        ]);

        $departemen->update($validated);

        return back()->with('success', 'Departemen berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Departemen $departemen)
    {
        if ($departemen->lokasi()->count() > 0) {
            return back()->with('error', 'Tidak dapat menghapus departemen yang memiliki lokasi.');
        }

        $departemen->delete();

        return back()->with('success', 'Departemen berhasil dihapus.');
    }

    /**
     * Restore a soft-deleted departemen
     */
    public function restore($id)
    {
        $departemen = Departemen::withTrashed()->findOrFail($id);
        $departemen->restore();

        return back()->with('success', 'Departemen berhasil dipulihkan.');
    }

    /**
     * Permanently delete a departemen
     */
    public function forceDestroy($id)
    {
        $departemen = Departemen::withTrashed()->findOrFail($id);

        if ($departemen->lokasi()->withTrashed()->count() > 0) {
            return back()->with('error', 'Tidak dapat menghapus permanen departemen yang memiliki lokasi.');
        }

        $departemen->forceDelete();

        return back()->with('success', 'Departemen berhasil dihapus secara permanen.');
    }
}
