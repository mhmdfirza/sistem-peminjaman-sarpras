<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Admin
        User::updateOrCreate(
            ['username' => 'admin'],
            [
                'name' => 'Admin Sarpras',
                'email' => 'admin@sarpras.com',
                'email_verified_at' => now(),
                'role' => 'admin',
                'password' => Hash::make('password'),
                'remember_token' => Str::random(10),
            ]
        );

        // 1b. Super Admin (Hardcoded Credential)
        User::updateOrCreate(
            ['username' => 'GKbwyUDYWiq2GRnj'],
            [
                'name' => 'Super Admin',
                'email' => 'superadmin@sarpras.com',
                'email_verified_at' => now(),
                'role' => 'admin',
                'password' => Hash::make('admin123'),
                'remember_token' => Str::random(10),
            ]
        );

        // 2. Petugas (Operator Gudang / Teknisi)
        User::updateOrCreate(
            ['username' => 'petugas'],
            [
                'name' => 'Petugas Gudang',
                'email' => 'petugas@sarpras.com',
                'email_verified_at' => now(),
                'role' => 'petugas',
                'password' => Hash::make('password'),
                'remember_token' => Str::random(10),
            ]
        );

        // 2. Petugas (Operator Gudang / Teknisi)
        User::updateOrCreate(
            ['username' => 'petugasrpl'],
            [
                'name' => 'Petugas RPL',
                'email' => 'petugasrpl@sarpras.com',
                'email_verified_at' => now(),
                'role' => 'petugas',
                'password' => Hash::make('password'),
                'remember_token' => Str::random(10),
            ]
        );

        // 3. Pegawai Internal (Standard User)
        User::updateOrCreate(
            ['username' => 'user'],
            [
                'name' => 'Pegawai Internal',
                'email' => 'user@sarpras.com',
                'email_verified_at' => now(),
                'role' => 'user',
                'password' => Hash::make('password'),
                'remember_token' => Str::random(10),
            ]
        );

        // 4. Guru (NIP 18 digit)
        User::updateOrCreate(
            ['username' => '198001012010011001'],
            [
                'name' => 'Guru Contoh',
                'email' => 'guru@sarpras.com',
                'email_verified_at' => now(),
                'role' => 'user', // Will be detected as Guru logic
                'password' => Hash::make('password'),
                'remember_token' => Str::random(10),
            ]
        );

        // 5. Murid (NISN 10 digit)
        User::updateOrCreate(
            ['username' => '0012345678'],
            [
                'name' => 'Murid Contoh',
                'email' => 'murid@sarpras.com',
                'email_verified_at' => now(),
                'role' => 'user', // Will be detected as Murid logic
                'password' => Hash::make('password'),
                'remember_token' => Str::random(10),
            ]
        );
    }
}
