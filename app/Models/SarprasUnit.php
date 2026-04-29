<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class SarprasUnit extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'sarpras_units';

    protected $fillable = [
        'sarpras_id',
        'kode_inventaris',
        'qr_code_path',
        'lokasi_id',
        'kondisi', // baik, rusak_ringan, rusak_berat
        'status', // available, on_loan, maintenance, lost, broken
        'tanggal_perolehan',
        'sumber_dana',
        'harga_perolehan',
        'tanggal_maintenance',
        'catatan',
        'parent_id',
    ];

    protected $casts = [
        'tanggal_perolehan' => 'date',
        'tanggal_maintenance' => 'date',
        'harga_perolehan' => 'decimal:2',
    ];

    // Relationships
    public function sarpras()
    {
        return $this->belongsTo(Sarpras::class);
    }

    public function lokasi()
    {
        return $this->belongsTo(Lokasi::class);
    }

    public function parent()
    {
        return $this->belongsTo(SarprasUnit::class, 'parent_id');
    }

    public function children()
    {
        return $this->hasMany(SarprasUnit::class, 'parent_id');
    }

    // Future relationship for peminjaman
    public function peminjaman()
    {
        return $this->hasMany(Peminjaman::class);
    }

    // Scopes
    public function scopeAvailable($query)
    {
        return $query->where('status', 'available');
    }

    public function scopeOnLoan($query)
    {
        return $query->where('status', 'on_loan');
    }

    public function scopeMaintenance($query)
    {
        return $query->where('status', 'maintenance');
    }
}
