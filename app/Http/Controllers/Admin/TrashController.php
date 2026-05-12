<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Category;
use App\Models\Departemen;
use App\Models\Lokasi;
use App\Models\Peminjaman;
use App\Models\Pengembalian;
use App\Models\Sarpras;
use App\Models\User;
use Inertia\Inertia;

class TrashController extends Controller
{
    public function index(Request $request)
    {
        $type = $request->query('type', 'sarpras');
        $modelClass = $this->getModelClass($type);

        if (!$modelClass) {
            return redirect()->route('trash.index', ['type' => 'sarpras']);
        }

        $query = $modelClass::onlyTrashed();

        // Eager load relations if necessary
        $relations = $this->getRelations($type);
        if (!empty($relations)) {
            $query->with($relations);
        }

        if ($request->search) {
            $this->applySearch($query, $type, $request->search);
        }

        $trash = $query->orderBy('deleted_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/Trash/Index', [
            'trash' => $trash,
            'type' => $type,
            'filters' => $request->only(['search', 'type']),
        ]);
    }

    public function restore(Request $request, $type, $id)
    {
        $modelClass = $this->getModelClass($type);
        if (!$modelClass)
            abort(404);

        $item = $modelClass::onlyTrashed()->findOrFail($id);
        $item->restore();

        return back()->with('success', 'Data berhasil dipulihkan.');
    }

    public function forceDelete(Request $request, $type, $id)
    {
        $modelClass = $this->getModelClass($type);
        if (!$modelClass)
            abort(404);

        $item = $modelClass::onlyTrashed()->findOrFail($id);
        $item->forceDelete();

        return back()->with('success', 'Data berhasil dihapus permanen.');
    }

    // Helper to get model class
    private function getModelClass($type)
    {
        return match ($type) {
            'sarpras' => Sarpras::class,
            'category' => Category::class,
            'lokasi' => Lokasi::class,
            'departemen' => Departemen::class,
            'user' => User::class,
            'peminjaman' => Peminjaman::class,
            'pengembalian' => Pengembalian::class,
            default => null,
        };
    }

    // Helper for relations
    private function getRelations($type)
    {
        $common = ['deletionLog.user'];
        return match ($type) {
            'sarpras' => array_merge($common, ['category', 'lokasi']),
            'lokasi' => array_merge($common, ['departemen']),
            'peminjaman' => array_merge($common, ['user', 'sarpras']),
            'pengembalian' => array_merge($common, ['peminjaman.user', 'peminjaman.sarpras']),
            default => $common,
        };
    }

    // Helper for search
    private function applySearch($query, $type, $search)
    {
        switch ($type) {
            case 'sarpras':
                $query->where('nama', 'like', "%{$search}%")
                    ->orWhere('kode', 'like', "%{$search}%");
                break;
            case 'category':
                $query->where('nama_kategori', 'like', "%{$search}%");
                break;
            case 'lokasi':
                $query->where('nama_lokasi', 'like', "%{$search}%");
                break;
            case 'departemen':
                $query->where('nama_departemen', 'like', "%{$search}%");
                break;
            case 'user':
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
                break;
            case 'peminjaman':
                $query->where('kode_peminjaman', 'like', "%{$search}%");
                break;
            // Add other cases as needed
        }
    }
}
