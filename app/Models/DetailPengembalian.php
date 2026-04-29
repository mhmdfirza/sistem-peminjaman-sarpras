<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DetailPengembalian extends Model
{
    use HasFactory;

    protected $table = 'detail_pengembalian';

    protected $fillable = [
        'pengembalian_id',
        'detail_peminjaman_id',
        'kondisi_akhir',
        'status_perubahan',
        'kelengkapan_kembali',
        'keterangan',
        'foto_bukti',
    ];

    protected $casts = [
        'kelengkapan_kembali' => 'array',
    ];

    public function pengembalian()
    {
        return $this->belongsTo(Pengembalian::class);
    }

    public function detailPeminjaman()
    {
        return $this->belongsTo(DetailPeminjaman::class);
    }
}
