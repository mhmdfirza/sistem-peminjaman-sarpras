<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pengembalian extends Model
{
    use HasFactory;

    protected $table = 'pengembalian';

    protected $fillable = [
        'peminjaman_id',
        'tgl_pengembalian',
        'kondisi_awal',
        'kondisi_alat',
        'deskripsi_kerusakan',
        'foto_url',
        'petugas_id',
    ];

    // Condition constants
    const KONDISI_BAIK = 'baik';
    const KONDISI_RUSAK_RINGAN = 'rusak_ringan';
    const KONDISI_RUSAK_BERAT = 'rusak_berat';
    const KONDISI_HILANG = 'hilang';

    protected $casts = [
        'tgl_pengembalian' => 'datetime',
    ];

    public function peminjaman()
    {
        return $this->belongsTo(Peminjaman::class);
    }

    public function petugas()
    {
        return $this->belongsTo(User::class, 'petugas_id');
    }
}
