<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Pengembalian extends Model
{
    use HasFactory, SoftDeletes;
    use \App\Traits\LogActivity;

    protected $table = 'pengembalian';

    protected $fillable = [
        'peminjaman_id',
        'jumlah_kembali',
        'tgl_pengembalian',
        'kondisi_alat', // Actual column
        'deskripsi_kerusakan',
        'foto_url', // Actual column
        'petugas_id',
    ];

    protected $appends = [
        'kondisi_awal',
        'kondisi_saat_pengembalian',
        'foto_kondisi',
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

    public function details()
    {
        return $this->hasMany(DetailPengembalian::class);
    }

    // Accessors
    /**
     * Retrieves the initial condition of the item when it was borrowed.
     * 
     * Important Performance Consideration:
     * This method attempts to use eager loaded relationships (`peminjaman.details`)
     * to avoid the N+1 query problem when listing multiple return records.
     * If relations are not loaded, it falls back to a direct database query.
     */
    public function getKondisiAwalAttribute()
    {
        // Try to get from related Peminjaman -> Details
        // This requires peminjaman.details to be eager loaded for performance
        if ($this->relationLoaded('peminjaman')) {
            $peminjaman = $this->peminjaman;
            if ($peminjaman && $peminjaman->relationLoaded('details')) {
                $firstDetail = $peminjaman->details->first();
                return $firstDetail ? $firstDetail->kondisi_fisik : null;
            }
            // Fallback if details not loaded but we need it (N+1 risk)
            $firstDetail = $peminjaman ? $peminjaman->details()->first() : null;
            return $firstDetail ? $firstDetail->kondisi_fisik : null;
        }
        return null;
    }

    public function getKondisiSaatPengembalianAttribute()
    {
        return $this->kondisi_alat;
    }

    public function getFotoKondisiAttribute()
    {
        return $this->foto_url;
    }
}
