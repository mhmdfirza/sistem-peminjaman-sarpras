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
        'departemen_id',
        'barang_id',
        'petugas_id',
        'judul',
        'deskripsi',
        'lokasi',
        'image',
        'status',
        'progress',
    ];

    protected $casts = [
        'progress' => 'array',
    ];

    // Status constants
    const STATUS_OPEN = 'open';
    const STATUS_IN_PROGRESS = 'in_progress';
    const STATUS_WAITING = 'waiting';
    const STATUS_RESOLVED = 'resolved';
    const STATUS_CLOSED = 'closed';

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function petugas()
    {
        return $this->belongsTo(User::class, 'petugas_id');
    }

    public function departemen()
    {
        return $this->belongsTo(Departemen::class);
    }

    public function barang()
    {
        return $this->belongsTo(Sarpras::class, 'barang_id');
    }

    public function komentar()
    {
        return $this->hasMany(PengaduanKomentar::class, 'pengaduan_id');
    }

    // Scopes
    public function scopeByStatus($query, $status)
    {
        return $query->where('status', $status);
    }

    public function scopeByUser($query, $userId)
    {
        return $query->where('user_id', $userId);
    }

    public function scopeByDepartemen($query, $departemenId)
    {
        return $query->where('departemen_id', $departemenId);
    }
}
