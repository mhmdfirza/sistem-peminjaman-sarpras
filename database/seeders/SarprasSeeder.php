<?php

namespace Database\Seeders;

use App\Models\Sarpras;
use App\Models\Category;
use App\Models\Lokasi;
use Illuminate\Database\Seeder;

class SarprasSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * Strategi seeding:
     * 1. Buat ruangan terlebih dahulu (untuk parent_id)
     * 2. Buat item dalam berbagai kondisi dengan distribusi realistis:
     *    - 50% tersedia (kondisi baik)
     *    - 20% dipinjam
     *    - 15% maintenance
     *    - 10% rusak berat
     *    - 5% item consumable
     * 3. Beberapa item akan diletakkan di dalam ruangan (parent_id)
     */
    public function run(): void
    {
        // Pastikan Category dan Lokasi sudah ada
        if (Category::count() === 0 || Lokasi::count() === 0) {
            $this->command->error('❌ Categories dan Lokasi harus di-seed terlebih dahulu! Jalankan db:seed --class=CategorySeeder dan LokasiSeeder');
            return;
        }

        // Get specific locations for test users
        $rplLocation = Lokasi::where('nama_lokasi', 'like', '%RPL%')->first();
        $tuLocation = Lokasi::where('nama_lokasi', 'like', '%Tata Usaha%')->first();

        $this->command->info('🏗️  Memulai seeding Master Sarpras & Unit...');

        // Step 1: Create Master Items
        // Create 10 random items
        Sarpras::factory()->count(10)->create();

        // Create 5 items specifically for RPL
        if ($rplLocation) {
            Sarpras::factory()->count(5)->create(['lokasi_id' => $rplLocation->id]);
            $this->command->info("   ✅ 5 Master Items created for RPL");
        }

        // Create 5 items specifically for TU
        if ($tuLocation) {
            Sarpras::factory()->count(5)->create(['lokasi_id' => $tuLocation->id]);
            $this->command->info("   ✅ 5 Master Items created for TU");
        }

        $masters = Sarpras::all();

        // Step 2: Create Physical Units for each Master
        foreach ($masters as $master) {
            $qty = ($master->keterangan === 'consumable') ? rand(20, 50) : rand(3, 15);

            \App\Models\SarprasUnit::factory()
                ->count($qty)
                ->create([
                    'sarpras_id' => $master->id,
                ]);

            $this->command->info("   ✅ Master: {$master->nama} -> {$qty} unit dibuat");
        }

        // Summary
        $totalMaster = Sarpras::count();
        $totalUnits = \App\Models\SarprasUnit::count();
        $this->command->newLine();
        $this->command->info("✨ Seeding Sarpras selesai!");
        $this->command->info("📊 Total Master Barang: {$totalMaster}");
        $this->command->info("📊 Total Physical Units: {$totalUnits}");
        $this->command->newLine();
    }
}
