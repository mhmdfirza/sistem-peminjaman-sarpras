<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PengaduanKomentar extends Model
{
    use HasFactory;

    protected $table = 'pengaduan_komentar';

    protected $fillable = [
        'pengaduan_id',
        'user_id',
        'isi_komentar',
    ];

    public function pengaduan()
    {
        return $this->belongsTo(Pengaduan::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
