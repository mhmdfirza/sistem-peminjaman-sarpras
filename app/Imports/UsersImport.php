<?php

namespace App\Imports;

use App\Models\User;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithValidation;

class UsersImport implements ToCollection, WithHeadingRow
{
    public $createdUsers = [];

    public function collection(Collection $rows)
    {
        foreach ($rows as $row) {
            $this->createUser($row);
        }
    }

    private function createUser($row)
    {
        // Use get() to safely retrieve values from Collection without errors
        // Try multiple possible headers for identifier
        $nisn = $row->get('nisn') ?? $row->get('nis') ?? $row->get('nip') ?? $row->get('username') ?? $row->get('nomor_induk');

        if (!$nisn) {
            return; // Skip if no identifier found
        }

        // Try multiple possible headers for name
        $name = $row->get('nama') ?? $row->get('nama_lengkap') ?? $row->get('name');
        if (!$name) {
            // Fallback if name is missing? maybe skip or use identifier
            $name = $nisn;
        }

        $password = Str::random(8);
        $kelas = $row->get('kelas') ?? $row->get('rombel');

        // Determine role logic:
        // 1. If 'role' is explicitly provided in CSV, use it.
        // 2. If 'kelas' is filled, assume 'murid'.
        // 3. Otherwise, assume 'guru' (since Petugas/Admin are rare via bulk import, or specific enough to be manual).

        $roleInput = $row->get('role');
        if ($roleInput) {
            $role = strtolower($roleInput);
        } else {
            $role = $kelas ? 'murid' : 'guru';
        }

        // Check if user already exists
        $existingUser = User::where('username', $nisn)->orWhere('email', $nisn)->first();
        if ($existingUser) {
            return; // Skip duplicate
        }

        $user = User::create([
            'name' => $name,
            'username' => $nisn,
            'email' => null, // Email initially empty
            'password' => Hash::make($password),
            'role' => $role,
            'kelas' => $role === 'murid' ? $kelas : null, // Only store kelas if valid for role? Or just store it.
            'status' => 'active',
        ]);

        $this->createdUsers[] = [
            'name' => $user->name,
            'username' => $user->username,
            'password' => $password,
            'role' => $user->role,
            'kelas' => $user->kelas,
        ];
    }
}
