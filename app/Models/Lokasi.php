<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Lokasi extends Model
{
    use HasFactory, SoftDeletes;
    use \App\Traits\LogActivity;

    protected $table = 'lokasi';

    protected $fillable = [
        'departemen_id',
        'nama_lokasi',
        'jam_operasional_buka',
        'jam_operasional_tutup',
        'durasi_pinjam_max_hari',
    ];

    protected $appends = ['nama'];

    public function getNamaAttribute()
    {
        return $this->nama_lokasi;
    }

    public function departemen()
    {
        return $this->belongsTo(Departemen::class);
    }

    public function sarpras()
    {
        return $this->hasMany(Sarpras::class);
    }

    public function peminjaman()
    {
        return $this->hasMany(Peminjaman::class, 'lokasi_asal_id');
    }
}