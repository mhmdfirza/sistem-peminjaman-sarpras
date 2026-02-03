<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Peminjaman extends Model
{
    use HasFactory;

    protected $table = 'peminjaman';

    protected $fillable = [
        'user_id',
        'sarpras_id',
        'lokasi_asal_id',
        'kode_peminjaman',
        'jumlah',
        'tujuan_peminjaman',
        'tgl_pinjam',
        'tgl_kembali_rencana',
        'tgl_kembali_actual',
        'status',
        'petugas_id',
        'alasan_ditolak',
    ];

    // Status constants
    const STATUS_MENUNGGU = 'menunggu';
    const STATUS_DISETUJUI = 'disetujui';
    const STATUS_DITOLAK = 'ditolak';
    const STATUS_DIPINJAM = 'dipinjam';
    const STATUS_DIKEMBALIKAN = 'dikembalikan';

    protected $casts = [
        'tgl_pinjam' => 'datetime',
        'tgl_kembali_rencana' => 'datetime',
        'tgl_kembali_actual' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function sarpras()
    {
        return $this->belongsTo(Sarpras::class);
    }

    public function lokasiAsal()
    {
        return $this->belongsTo(Lokasi::class, 'lokasi_asal_id');
    }

    public function pengembalian()
    {
        return $this->hasOne(Pengembalian::class);
    }

    public function petugas()
    {
        return $this->belongsTo(User::class, 'petugas_id');
    }

    // Scopes
    public function scopeMenunggu($query)
    {
        return $query->where('status', self::STATUS_MENUNGGU);
    }

    public function scopeAktif($query)
    {
        return $query->whereIn('status', [self::STATUS_DISETUJUI, self::STATUS_DIPINJAM]);
    }

    public function scopeByUser($query, $userId)
    {
        return $query->where('user_id', $userId);
    }

    // Helper methods
    public static function generateKodePeminjaman()
    {
        $date = now()->format('Ymd');
        $lastCode = self::where('kode_peminjaman', 'like', "PJM-{$date}-%")
            ->orderBy('kode_peminjaman', 'desc')
            ->first();

        if ($lastCode) {
            $lastNumber = (int) substr($lastCode->kode_peminjaman, -4);
            $newNumber = str_pad($lastNumber + 1, 4, '0', STR_PAD_LEFT);
        } else {
            $newNumber = '0001';
        }

        return "PJM-{$date}-{$newNumber}";
    }
}
