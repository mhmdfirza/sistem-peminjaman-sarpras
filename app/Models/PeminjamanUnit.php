<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PeminjamanUnit extends Model
{
    use HasFactory;

    protected $table = 'peminjaman_units';

    protected $fillable = [
        'peminjaman_id',
        'sarpras_unit_id',
        'kondisi_keluar',
        'kondisi_kembali',
    ];

    public function peminjaman()
    {
        return $this->belongsTo(Peminjaman::class);
    }

    public function unit()
    {
        return $this->belongsTo(SarprasUnit::class, 'sarpras_unit_id');
    }
}
