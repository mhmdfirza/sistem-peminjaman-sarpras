<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SarprasConditionHistory extends Model
{
    use HasFactory;

    protected $table = 'sarpras_condition_histories';

    protected $fillable = [
        'sarpras_id',
        'peminjaman_id',
        'kondisi_sebelumnya',
        'kondisi_setelahnya',
        'deskripsi',
        'petugas_id',
    ];

    public function sarpras()
    {
        return $this->belongsTo(Sarpras::class);
    }

    public function peminjaman()
    {
        return $this->belongsTo(Peminjaman::class);
    }

    public function petugas()
    {
        return $this->belongsTo(User::class, 'petugas_id');
    }
}
