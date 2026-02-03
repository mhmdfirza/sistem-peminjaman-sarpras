<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Sarpras extends Model
{
    use HasFactory;

    protected $table = 'sarpras';

    use SoftDeletes;

    protected $fillable = [
        'kode',
        'nama',
        'image',
        'kategori',
        'category_id',
        'lokasi_id',
        'jumlah_stok',
        'kondisi_saat_ini',
        'status',
        'catatan',
        'tanggal_maintenance',
    ];

    protected $casts = [
        'tanggal_maintenance' => 'date',
    ];

    public function lokasi()
    {
        return $this->belongsTo(Lokasi::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function inspectionChecklist()
    {
        return $this->hasMany(InspectionChecklist::class);
    }

    public function peminjaman()
    {
        return $this->hasMany(Peminjaman::class);
    }
}
