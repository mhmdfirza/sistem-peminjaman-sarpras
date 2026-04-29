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
    use \App\Traits\LogActivity;

    protected $fillable = [
        'kode', // Master Code / SKU
        'nama',
        'merk_tipe',
        'spesifikasi',
        'category_id',
        'lokasi_id',
        'image',
        'keterangan', // asset/consumable
        'frekuensi_maintenance', // template schedule
    ];

    protected $appends = ['jumlah_stok']; // Add this to ensure it's in JSON

    protected $casts = [
        'tanggal_maintenance' => 'date',
        'frekuensi_maintenance' => 'integer',
        'jumlah_stok' => 'integer',
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function lokasi()
    {
        return $this->belongsTo(Lokasi::class);
    }

    public function units()
    {
        return $this->hasMany(SarprasUnit::class);
    }

    /**
     * Calculate total physical stock owned.
     * Excludes units that are permanently disposed/removed.
     */
    public function getTotalStokAttribute()
    {
        return $this->units()->where('status', '!=', 'disposed')->count();
    }

    /**
     * Calculate currently available stock for new loans.
     * Only counts units specifically marked as 'available' 
     * (not currently borrowed, broken, or under maintenance).
     */
    public function getTersediaStokAttribute()
    {
        return $this->units()->where('status', 'available')->count();
    }

    // Alias for frontend compatibility
    public function getJumlahStokAttribute()
    {
        return $this->tersedia_stok;
    }
    /**
     * Get all QR Codes for this item
     */
    public function qrCodes()
    {
        return $this->morphMany(QrCode::class, 'reference');
    }

    /**
     * Get the active static QR Code for this item
     */
    public function staticQrCode()
    {
        return $this->morphOne(QrCode::class, 'reference')
            ->where('qr_type', 'static')
            ->where('is_active', true);
    }

    /**
     * Get the condition history for this item
     */
    public function conditionHistories()
    {
        return $this->hasMany(SarprasConditionHistory::class);
    }

    /**
     * Get the loans for this item
     */
    public function peminjaman()
    {
        return $this->hasMany(Peminjaman::class);
    }

    /**
     * Scope a query to only include items accessible by the given user.
     * 
     * Security/Authorization logic:
     * If the user is a 'petugas' (staff), they should only see items 
     * belonging to their assigned location (lokasi_tugas_id).
     * Admins and other roles bypass this restriction.
     * 
     * @param \Illuminate\Database\Eloquent\Builder $query
     * @param \App\Models\User $user
     */
    public function scopeForPetugas($query, $user)
    {
        if ($user->hasRole('petugas') && $user->lokasi_tugas_id) {
            return $query->where('lokasi_id', $user->lokasi_tugas_id);
        }
        return $query;
    }
}
