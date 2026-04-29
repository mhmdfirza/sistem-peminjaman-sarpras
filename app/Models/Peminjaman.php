<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

/*
|--------------------------------------------------------------------------
| Peminjaman (Loan) Model
|--------------------------------------------------------------------------
| This is the core model representing a borrowing transaction.
| It tracks the lifecycle of a loan from request (pending) to return (selesai).
| Relationships are complex, involving Users (borrower & admin), Sarpras, 
| specific physical Units (PeminjamanUnit), and QRCodes for pickup/return.
*/
class Peminjaman extends Model
{
    use HasFactory, SoftDeletes;
    // use \App\Traits\LogActivity;

    protected $table = 'peminjaman';

    protected $fillable = [
        'kode_peminjaman',
        'user_id',
        'petugas_id',
        'sarpras_id',
        'lokasi_asal_id',
        'jumlah',
        'keperluan',
        'tgl_pinjam',
        'tgl_kembali',
        'status',
        'catatan',
        'alasan_ditolak',
    ];

    protected $appends = ['tujuan_peminjaman', 'return_qr_code_data', 'tgl_kembali_rencana'];


    // Status constants
    const STATUS_PENDING = 'pending';
    const STATUS_APPROVED = 'disetujui';
    const STATUS_REJECTED = 'ditolak';
    const STATUS_ON_LOAN = 'sedang_dipinjam';
    const STATUS_RETURNED = 'selesai';
    const STATUS_LATE = 'terlambat';

    // Legacy/Alias support for system-wide compatibility
    const STATUS_WAITING = 'pending';
    const STATUS_MENUNGGU = 'pending';
    const STATUS_APPROVED_ALIAS = 'disetujui';
    const STATUS_WAITING_FOR_PICK = 'disetujui';
    const STATUS_DISETUJUI = 'disetujui';
    const STATUS_DITOLAK = 'ditolak';
    const STATUS_DIPINJAM = 'sedang_dipinjam';
    const STATUS_MUST_RETURN = 'terlambat';
    const STATUS_COMPLETED = 'selesai';
    const STATUS_NOT_COMPLETED = 'selesai';
    const STATUS_DIKEMBALIKAN = 'selesai';
    const STATUS_PARTIAL_RETURN = 'dikembalikan_sebagian';

    protected $casts = [
        'tgl_pinjam' => 'date',
        'tgl_kembali' => 'date',
    ];

    /**
     * Boot the model.
     * Used here to hook into model events.
     */
    protected static function boot()
    {
        parent::boot();

        // Automatically generate a unique borrowing code before creating a new record
        static::creating(function ($peminjaman) {
            if (empty($peminjaman->kode_peminjaman)) {
                $peminjaman->kode_peminjaman = self::generateKodePeminjaman();
            }
        });
    }


    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function petugas()
    {
        return $this->belongsTo(User::class, 'petugas_id');
    }

    public function checklists()
    {
        return $this->hasMany(ChecklistKondisi::class, 'peminjaman_id');
    }

    public function sarpras()
    {
        return $this->belongsTo(Sarpras::class);
    }

    public function lokasiAsal()
    {
        return $this->belongsTo(Lokasi::class, 'lokasi_asal_id');
    }

    public function units()
    {
        return $this->hasMany(PeminjamanUnit::class, 'peminjaman_id');
    }

    public function details()
    {
        return $this->hasMany(DetailPeminjaman::class, 'peminjaman_id');
    }

    public function sarprasUnits()
    {
        return $this->hasManyThrough(SarprasUnit::class, PeminjamanUnit::class, 'peminjaman_id', 'id', 'id', 'sarpras_unit_id');
    }

    /**
     * Algorithm to generate a sequential unique code for borrowing requests.
     * Format: PJM-YYYYMMDD-XXXX (e.g., PJM-20231025-0001)
     * Resets to 0001 each day to keep codes manageable and chronological.
     */
    public static function generateKodePeminjaman()
    {
        $prefix = 'PJM-' . date('Ymd');
        
        // Find the latest borrowing code created today to determine the next sequence number
        $lastEntry = self::where('kode_peminjaman', 'like', $prefix . '%')
            ->orderBy('kode_peminjaman', 'desc')
            ->first();

        // If no records exist today, start fresh
        if (!$lastEntry) {
            return $prefix . '0001';
        }

        // Extract the last 4 digits, increment, and pad with zeros
        $lastNumber = intval(substr($lastEntry->kode_peminjaman, -4));
        $nextNumber = str_pad($lastNumber + 1, 4, '0', STR_PAD_LEFT);

        return $prefix . $nextNumber;
    }

    public function pickupQrCode()
    {
        return $this->morphOne(QrCode::class, 'reference', 'reference_type', 'reference_id')
            ->where('qr_type', 'pickup')
            ->latest();
    }

    public function returnQrCode()
    {
        return $this->morphOne(QrCode::class, 'reference', 'reference_type', 'reference_id')
            ->where('qr_type', 'return')
            ->latestOfMany(); // Use latestOfMany for better performance/correctness with one-to-one
    }

    /**
     * Accessor to ensure Return QR exists for active loans
     * Usage: $peminjaman->return_qr_code_data
     * 
     * Why: Users need a QR code to return items. If the background job/flow 
     * failed to generate one during approval/pickup, this dynamic accessor 
     * acts as a fallback mechanism to generate it on-the-fly when requested.
     */
    public function getReturnQrCodeDataAttribute()
    {
        // Try to get from relationship (eager loaded or not)
        $qr = $this->returnQrCode;

        // If missing and status dictates an active loan (item is out), generate it
        if (!$qr && in_array($this->status, ['sedang_dipinjam', 'terlambat', 'dikembalikan_sebagian', 'selesai'])) {
            
            // Create a new return QR code with a secure random token
            $qr = QrCode::create([
                'reference_type' => 'peminjaman',
                'reference_id' => $this->id,
                'qr_type' => 'return',
                'token' => \Illuminate\Support\Str::random(32),
                'is_active' => true,
            ]);
            
            // Update loaded relation in memory to prevent duplicate generation during the same request cycle
            $this->setRelation('returnQrCode', $qr); 
        }

        return $qr;
    }

    public function getStatusLabelAttribute(): string
    {
        return match ($this->status) {
            'pending' => 'Menunggu Persetujuan',
            'disetujui' => 'Disetujui',
            'ditolak' => 'Ditolak',
            'sedang_dipinjam' => 'Sedang Dipinjam',
            'selesai' => 'Selesai',
            'terlambat' => 'Terlambat',
            default => ucfirst($this->status),
        };
    }

    public function getTujuanPeminjamanAttribute(): ?string
    {
        return $this->keperluan;
    }

    public function getTglKembaliRencanaAttribute(): ?string
    {
        return $this->tgl_kembali ? $this->tgl_kembali->format('Y-m-d') : null;
    }
}
