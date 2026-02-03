<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class DepartemenSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $departemen = [
            ['nama_departemen' => 'Tata Usaha', 'deskripsi' => 'Bagian administrasi dan tata usaha sekolah'],
            ['nama_departemen' => 'Kesiswaan', 'deskripsi' => 'Bagian yang mengelola urusan kesiswaan'],
            ['nama_departemen' => 'Kurikulum', 'deskripsi' => 'Bagian yang mengelola kurikulum pembelajaran'],
            ['nama_departemen' => 'Humas', 'deskripsi' => 'Bagian hubungan masyarakat'],
            ['nama_departemen' => 'Ekstrakurikuler', 'deskripsi' => 'Bagian yang mengelola kegiatan ekstrakurikuler'],
            ['nama_departemen' => 'Rekayasa Perangkat Lunak', 'deskripsi' => 'Jurusan Rekayasa Perangkat Lunak'],
            ['nama_departemen' => 'Teknik Komputer Jaringan', 'deskripsi' => 'Jurusan Teknik Komputer Jaringan'],
            ['nama_departemen' => 'Teknik Kimia Industri', 'deskripsi' => 'Jurusan Teknik Kimia Industri'],
            ['nama_departemen' => 'Akuntansi', 'deskripsi' => 'Jurusan Akuntansi'],
            ['nama_departemen' => 'Manajemen Perkantoran', 'deskripsi' => 'Jurusan Manajemen Perkantoran'],
            ['nama_departemen' => 'Bisnis Digital', 'deskripsi' => 'Jurusan Bisnis Digital'],
            ['nama_departemen' => 'Desain Komunikasi Visual', 'deskripsi' => 'Jurusan Desain Komunikasi Visual'],
            ['nama_departemen' => 'Animasi', 'deskripsi' => 'Jurusan Animasi'],
            ['nama_departemen' => 'Usaha Layanan Wisata', 'deskripsi' => 'Jurusan Usaha Layanan Wisata'],
            ['nama_departemen' => 'Produksi dan Siaran Program Televisi', 'deskripsi' => 'Jurusan Produksi dan Siaran Program Televisi'],
        ];

        $timestamp = Carbon::now();

        foreach ($departemen as $dept) {
            // Check if department already exists
            $exists = DB::table('departemen')
                ->where('nama_departemen', $dept['nama_departemen'])
                ->exists();

            // Only insert if it doesn't exist
            if (!$exists) {
                DB::table('departemen')->insert([
                    'nama_departemen' => $dept['nama_departemen'],
                    'deskripsi' => $dept['deskripsi'],
                    'created_at' => $timestamp,
                    'updated_at' => $timestamp,
                ]);
            }
        }

        $this->command->info('✅ Departemen data seeded successfully!');
    }
}
