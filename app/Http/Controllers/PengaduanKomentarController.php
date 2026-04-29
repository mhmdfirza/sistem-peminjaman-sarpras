<?php

namespace App\Http\Controllers;

use App\Models\Pengaduan;
use App\Models\PengaduanKomentar;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class PengaduanKomentarController extends Controller
{
    /**
     * Store a newly created comment in storage.
     */
    public function store(Request $request, Pengaduan $pengaduan)
    {
        $validated = $request->validate([
            'isi_komentar' => 'required|string',
        ]);

        $user = Auth::user();

        // Verify access to the complaint before commenting
        if ($user->role === 'user' && $pengaduan->user_id !== $user->id) {
            abort(403);
        }
        if ($user->role === 'petugas') {
            $deptId = $user->lokasiTugas->departemen_id ?? null;
            if ($deptId !== $pengaduan->departemen_id && $pengaduan->petugas_id !== $user->id) {
                abort(403);
            }
        }

        $komentar = new PengaduanKomentar();
        $komentar->pengaduan_id = $pengaduan->id;
        $komentar->user_id = $user->id;
        $komentar->isi_komentar = $validated['isi_komentar'];
        $komentar->save();

        return back()->with('success', 'Komentar ditambahkan.');
    }
}
