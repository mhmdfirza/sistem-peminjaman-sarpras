<?php

namespace Database\Seeders;

use App\Models\Lokasi;
use App\Models\Departemen;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class LokasiSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Pastikan departemen sudah ada
        if (Departemen::count() === 0) {
            $this->command->error('❌ Departemen harus di-seed terlebih dahulu!');
            return;
        }

        $this->command->info('📍 Membuat data Lokasi...');

        // Ambil departemen yang sudah ada
        $tatausaha = Departemen::where('nama_departemen', 'Tata Usaha')->first();
        $kesiswaan = Departemen::where('nama_departemen', 'Kesiswaan')->first();
        $kurikulum = Departemen::where('nama_departemen', 'Kurikulum')->first();
        $rpl = Departemen::where('nama_departemen', 'Rekayasa Perangkat Lunak')->first();
        $tkj = Departemen::where('nama_departemen', 'Teknik Komputer Jaringan')->first();
        $kimia = Departemen::where('nama_departemen', 'Teknik Kimia Industri')->first();

        $lokasi = [
            // Lokasi Tata Usaha
            ['departemen_id' => $tatausaha?->id, 'nama_lokasi' => 'Ruang Tata Usaha', 'jam_operasional_buka' => '07:00', 'jam_operasional_tutup' => '16:00', 'durasi_pinjam_max_hari' => 7],
            ['departemen_id' => $tatausaha?->id, 'nama_lokasi' => 'Gudang Umum', 'jam_operasional_buka' => '08:00', 'jam_operasional_tutup' => '15:00', 'durasi_pinjam_max_hari' => 14],

            // Lokasi Kesiswaan
            ['departemen_id' => $kesiswaan?->id, 'nama_lokasi' => 'Ruang Kesiswaan', 'jam_operasional_buka' => '07:00', 'jam_operasional_tutup' => '16:00', 'durasi_pinjam_max_hari' => 7],
            ['departemen_id' => $kesiswaan?->id, 'nama_lokasi' => 'Gudang Olahraga', 'jam_operasional_buka' => '07:00', 'jam_operasional_tutup' => '17:00', 'durasi_pinjam_max_hari' => 3],

            // Lokasi Kurikulum
            ['departemen_id' => $kurikulum?->id, 'nama_lokasi' => 'Ruang Kurikulum', 'jam_operasional_buka' => '07:00', 'jam_operasional_tutup' => '16:00', 'durasi_pinjam_max_hari' => 7],
            ['departemen_id' => $kurikulum?->id, 'nama_lokasi' => 'Perpustakaan', 'jam_operasional_buka' => '07:00', 'jam_operasional_tutup' => '15:00', 'durasi_pinjam_max_hari' => 14],

            // Lokasi RPL
            ['departemen_id' => $rpl?->id, 'nama_lokasi' => 'Lab Komputer RPL 1', 'jam_operasional_buka' => '07:00', 'jam_operasional_tutup' => '17:00', 'durasi_pinjam_max_hari' => 1],
            ['departemen_id' => $rpl?->id, 'nama_lokasi' => 'Lab Komputer RPL 2', 'jam_operasional_buka' => '07:00', 'jam_operasional_tutup' => '17:00', 'durasi_pinjam_max_hari' => 1],
            ['departemen_id' => $rpl?->id, 'nama_lokasi' => 'Ruang Kelas X RPL 1', 'jam_operasional_buka' => '07:00', 'jam_operasional_tutup' => '16:00', 'durasi_pinjam_max_hari' => 3],

            // Lokasi TKJ
            ['departemen_id' => $tkj?->id, 'nama_lokasi' => 'Lab Komputer TKJ 1', 'jam_operasional_buka' => '07:00', 'jam_operasional_tutup' => '17:00', 'durasi_pinjam_max_hari' => 1],
            ['departemen_id' => $tkj?->id, 'nama_lokasi' => 'Lab Jaringan TKJ', 'jam_operasional_buka' => '07:00', 'jam_operasional_tutup' => '17:00', 'durasi_pinjam_max_hari' => 1],
            ['departemen_id' => $tkj?->id, 'nama_lokasi' => 'Ruang Kelas XI TKJ 2', 'jam_operasional_buka' => '07:00', 'jam_operasional_tutup' => '16:00', 'durasi_pinjam_max_hari' => 3],

            // Lokasi Kimia
            ['departemen_id' => $kimia?->id, 'nama_lokasi' => 'Lab Kimia', 'jam_operasional_buka' => '07:00', 'jam_operasional_tutup' => '16:00', 'durasi_pinjam_max_hari' => 1],
            ['departemen_id' => $kimia?->id, 'nama_lokasi' => 'Gudang Kimia', 'jam_operasional_buka' => '08:00', 'jam_operasional_tutup' => '15:00', 'durasi_pinjam_max_hari' => 7],
        ];

        $count = 0;
        foreach ($lokasi as $lok) {
            if ($lok['departemen_id']) {  // Only insert if departemen exists
                // Check if location already exists
                $exists = DB::table('lokasi')
                    ->where('nama_lokasi', $lok['nama_lokasi'])
                    ->where('departemen_id', $lok['departemen_id'])
                    ->exists();

                if (!$exists) {
                    DB::table('lokasi')->insert([
                        'departemen_id' => $lok['departemen_id'],
                        'nama_lokasi' => $lok['nama_lokasi'],
                        'jam_operasional_buka' => $lok['jam_operasional_buka'],
                        'jam_operasional_tutup' => $lok['jam_operasional_tutup'],
                        'durasi_pinjam_max_hari' => $lok['durasi_pinjam_max_hari'],
                        'created_at' => now(),
                        'updated_at' => now(),
                    ]);
                    $count++;
                }
            }
        }

        $this->command->info("✅ {$count} lokasi berhasil dibuat");
    }
}
