<?php

namespace App\Services;

use App\Models\ActivityLog;
use Illuminate\Support\Facades\Auth;

/*
|--------------------------------------------------------------------------
| Activity Logging Service
|--------------------------------------------------------------------------
| This service handles all system activity tracking for audit trails.
| It centralizes the logging logic to ensure consistent data recording
| (user ID, action, description, IP, User Agent) across the application.
| Essential for security monitoring, debugging, and user accountability.
*/
class ActivityLogService
{
    /**
     * Core logging function to insert activity records into the database.
     * 
     * @param int|null $userId ID of the user performing the action (nullable for system actions)
     * @param string $aksi Categorized action name (e.g., 'Login', 'Peminjaman Approved')
     * @param string $deskripsi Detailed context of the action performed
     * @return void
     */
    public static function log(?int $userId, string $aksi, string $deskripsi): void
    {
        // Record activity with client context (IP and User-Agent) for security audits
        ActivityLog::create([
            'user_id' => $userId,
            'aksi' => $aksi,
            'deskripsi' => $deskripsi,
            'timestamp' => now(),
            'ip_address' => request()->ip(),
            'user_agent' => request()->userAgent(),
        ]);
    }

    /**
     * Log current user's login
     */
    public static function logLogin(): void
    {
        if (Auth::check()) {
            self::log(
                Auth::id(),
                'Login',
                Auth::user()->name . ' (' . Auth::user()->role . ') logged in'
            );
        }
    }

    /**
     * Log current user's logout
     */
    public static function logLogout(): void
    {
        if (Auth::check()) {
            $user = Auth::user();
            self::log(
                $user->id,
                'Logout',
                $user->name . ' (' . $user->role . ') logged out'
            );
        }
    }

    /**
     * Log peminjaman created
     */
    public static function logPeminjamanCreated($peminjaman): void
    {
        self::log(
            Auth::id(),
            'Peminjaman Created',
            'Created borrowing request ' . $peminjaman->kode_peminjaman .
            ' for ' . $peminjaman->sarpras->nama
        );
    }

    /**
     * Log peminjaman approved
     */
    public static function logPeminjamanApproved($peminjaman): void
    {
        self::log(
            Auth::id(),
            'Peminjaman Approved',
            'Approved borrowing ' . $peminjaman->kode_peminjaman .
            ' for user ' . $peminjaman->user->name
        );
    }

    /**
     * Log peminjaman rejected
     */
    public static function logPeminjamanRejected($peminjaman, string $reason): void
    {
        self::log(
            Auth::id(),
            'Peminjaman Rejected',
            'Rejected borrowing ' . $peminjaman->kode_peminjaman .
            '. Reason: ' . $reason
        );
    }

    /**
     * Log peminjaman status updated
     */
    public static function logPeminjamanStatusUpdated($peminjaman, string $oldStatus, string $newStatus): void
    {
        self::log(
            Auth::id(),
            'Peminjaman Status Updated',
            'Updated borrowing ' . $peminjaman->kode_peminjaman .
            ' status from ' . $oldStatus . ' to ' . $newStatus
        );
    }

    /**
     * Log pengembalian
     */
    public static function logPengembalian($pengembalian): void
    {
        self::log(
            Auth::id(),
            'Pengembalian',
            'Processed return for borrowing ' . $pengembalian->peminjaman->kode_peminjaman .
            '. Total items: ' . $pengembalian->jumlah_kembali
        );
    }

    /**
     * Log pengaduan created
     */
    public static function logPengaduanCreated($pengaduan): void
    {
        self::log(
            Auth::id(),
            'Pengaduan Created',
            'Created complaint: ' . $pengaduan->judul
        );
    }

    /**
     * Log pengaduan status updated
     */
    public static function logPengaduanStatusUpdated($pengaduan, string $oldStatus, string $newStatus): void
    {
        self::log(
            Auth::id(),
            'Pengaduan Status Updated',
            'Updated complaint #' . $pengaduan->id . ' status from ' . $oldStatus . ' to ' . $newStatus
        );
    }

    /**
     * Log sarpras CRUD
     */
    public static function logSarprasCRUD(string $action, $sarpras): void
    {
        self::log(
            Auth::id(),
            'Sarpras ' . ucfirst($action),
            ucfirst($action) . ' sarpras: ' . $sarpras->nama . ' (' . $sarpras->kode . ')'
        );
    }

    /**
     * Log user CRUD
     */
    public static function logUserCRUD(string $action, $user): void
    {
        self::log(
            Auth::id(),
            'User ' . ucfirst($action),
            ucfirst($action) . ' user: ' . $user->name . ' (' . $user->username . ')'
        );
    }
}
