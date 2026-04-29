<?php


namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Fortify\TwoFactorAuthenticatable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, TwoFactorAuthenticatable, SoftDeletes;
    use \App\Traits\LogActivity;

    /**
     * Atribut yang bisa diisi
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'username',
        'email',
        'kelas',
        'role',
        'status',
        'lokasi_tugas_id',
        'last_login_at',
        'password',
    ];

    /**
     * Atribut yang harus disembunyikan untuk serialisasi.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'two_factor_secret',
        'two_factor_recovery_codes',
        'remember_token',
    ];

    /**
     * Atribut yang harus diubah tipenya.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'two_factor_confirmed_at' => 'datetime',
        ];
    }

    public function peminjaman()
    {
        return $this->hasMany(Peminjaman::class);
    }

    public function pengaduan()
    {
        return $this->hasMany(Pengaduan::class);
    }

    public function komentarPengaduan()
    {
        return $this->hasMany(PengaduanKomentar::class);
    }

    public function activityLogs()
    {
        return $this->hasMany(ActivityLog::class);
    }

    public function lokasiTugas()
    {
        return $this->belongsTo(Lokasi::class, 'lokasi_tugas_id');
    }

    /**
     * Role-based Access Control (RBAC) Helper
     * 
     * Checks if the user has a specific role (or one of several roles).
     * Used extensively in Policies, Middleware, and Blade directives to 
     * restrict access to features (e.g., only Admin/Petugas can approve loans).
     * 
     * @param string|array $role
     * @return bool
     */
    public function hasRole($role)
    {
        if (is_array($role)) {
            return in_array($this->role, $role);
        }
        return $this->role === $role;
    }
}
