<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            ['nama_kategori' => 'Elektronik', 'deskripsi' => 'Perangkat elektronik seperti laptop, komputer, printer, dll'],
            ['nama_kategori' => 'Furniture', 'deskripsi' => 'Mebel dan perabotan seperti meja, kursi, lemari, dll'],
            ['nama_kategori' => 'Alat Tulis', 'deskripsi' => 'Alat tulis kantor seperti pulpen, kertas, spidol, dll'],
            ['nama_kategori' => 'Olahraga', 'deskripsi' => 'Peralatan olahraga seperti bola, raket, matras, dll'],
            ['nama_kategori' => 'Laboratorium', 'deskripsi' => 'Peralatan laboratorium seperti mikroskop, tabung reaksi, dll'],
            ['nama_kategori' => 'Kendaraan', 'deskripsi' => 'Kendaraan operasional seperti mobil, motor, dll'],
            ['nama_kategori' => 'Kebersihan', 'deskripsi' => 'Peralatan kebersihan seperti sapu, pel, pembersih, dll'],
            ['nama_kategori' => 'Multimedia', 'deskripsi' => 'Perangkat multimedia seperti proyektor, speaker, kamera, dll'],
            ['nama_kategori' => 'Ruangan', 'deskripsi' => 'Ruangan atau lokasi spesifik di dalam gedung, misal: Lab Komputer, Kelas X, Gudang'],
        ];

        foreach ($categories as $category) {
            DB::table('categories')->insert([
                'nama_kategori' => $category['nama_kategori'],
                'deskripsi' => $category['deskripsi'],
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
