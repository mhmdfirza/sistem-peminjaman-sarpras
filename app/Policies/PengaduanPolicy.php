<?php

namespace App\Policies;

use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class PengaduanPolicy
{
    use HandlesAuthorization;

    /**
     * Determine if the user can view any complaints
     */
    public function viewAny(User $user): bool
    {
        return in_array($user->role, ['admin', 'petugas']);
    }

    /**
     * Determine if the user can view a complaint
     */
    public function view(User $user): bool
    {
        return in_array($user->role, ['admin', 'petugas']);
    }

    /**
     * Determine if the user can update a complaint
     */
    public function update(User $user): bool
    {
        return in_array($user->role, ['admin', 'petugas']);
    }
}
