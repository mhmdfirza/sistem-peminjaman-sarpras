<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pengaduan extends Model
{
    use HasFactory;

    protected $table = 'pengaduan';

    protected $fillable = [
        'user_id',
        'judul',
        'deskripsi',
        'lokasi',
        'jenis_sarpras',
        'status',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function catatanPengaduan()
    {
        return $this->hasMany(CatatanPengaduan::class);
    }
}
