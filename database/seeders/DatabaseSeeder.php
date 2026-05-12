<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        $this->call([
            RoleSeeder::class,
            DepartemenSeeder::class,  // Harus pertama (Lokasi butuh Departemen)
            LokasiSeeder::class,      // Kedua, butuh Departemen
            CategorySeeder::class,
            SarprasSeeder::class,     // Terakhir, butuh Category dan Lokasi
        ]);

        // Create additional test users (10 regular users)
        User::factory()->count(10)->create([
            'role' => 'user',
        ]);

        // === SEED TEST DATA FOR REPORTS ===

        // Get petugas for assignments
        $petugas = \App\Models\User::where('role', 'petugas')->get();

        // 1. Create Peminjaman (Loans) with varied statuses
        $this->command->info('Creating Peminjaman records...');

        // Pending loans (10)
        \App\Models\Peminjaman::factory()->count(10)->pending()->create();

        // Approved loans (15)
        \App\Models\Peminjaman::factory()->count(15)->approved()->create();

        // On loan (20)
        \App\Models\Peminjaman::factory()->count(20)->onLoan()->create();

        // Completed loans (40) - these will have returns
        $completedLoans = \App\Models\Peminjaman::factory()->count(40)->completed()->create();

        // Rejected loans (5)
        \App\Models\Peminjaman::factory()->count(5)->rejected()->create();

        // 2. Create Pengembalian (Returns) for completed loans
        $this->command->info('Creating Pengembalian records...');

        foreach ($completedLoans as $loan) {
            // 60% good condition, 25% damaged, 15% lost
            $rand = rand(1, 100);

            if ($rand <= 60) {
                \App\Models\Pengembalian::factory()->good()->create([
                    'peminjaman_id' => $loan->id,
                    'jumlah_kembali' => $loan->jumlah,
                    'tgl_pengembalian' => $loan->tgl_kembali,
                    'petugas_id' => $petugas->random()->id ?? null,
                ]);
            } elseif ($rand <= 85) {
                \App\Models\Pengembalian::factory()->damaged()->create([
                    'peminjaman_id' => $loan->id,
                    'jumlah_kembali' => $loan->jumlah,
                    'tgl_pengembalian' => $loan->tgl_kembali,
                    'petugas_id' => $petugas->random()->id ?? null,
                ]);
            } else {
                \App\Models\Pengembalian::factory()->lost()->create([
                    'peminjaman_id' => $loan->id,
                    'jumlah_kembali' => 0,
                    'tgl_pengembalian' => $loan->tgl_kembali,
                    'petugas_id' => $petugas->random()->id ?? null,
                ]);
            }
        }

        // 3. Create Pengaduan (Complaints) with varied statuses
        $this->command->info('Creating Pengaduan records...');

        // Open complaints (10)
        \App\Models\Pengaduan::factory()->count(10)->open()->create();

        // In progress complaints (15)
        \App\Models\Pengaduan::factory()->count(15)->inProgress()->create();

        // Resolved complaints (20)
        \App\Models\Pengaduan::factory()->count(20)->resolved()->create();

        $this->command->info('Test data seeding completed!');
        $this->command->info('Total Peminjaman: 90');
        $this->command->info('Total Pengembalian: 40');
        $this->command->info('Total Pengaduan: 45');
    }
}