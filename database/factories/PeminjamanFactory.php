<?php

namespace Database\Factories;

use App\Models\Lokasi;
use App\Models\Peminjaman;
use App\Models\Sarpras;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class PeminjamanFactory extends Factory
{
    protected $model = Peminjaman::class;

    public function definition(): array
    {
        $tglPinjam = fake()->dateTimeBetween('-6 months', '-1 day');
        $tglKembali = (clone $tglPinjam)->modify('+' . fake()->numberBetween(1, 14) . ' days');

        return [
            'user_id' => User::where('role', '!=', 'admin')->inRandomOrder()->first()?->id ?? User::factory(),
            'sarpras_id' => Sarpras::inRandomOrder()->first()?->id ?? Sarpras::factory(),
            'lokasi_asal_id' => Lokasi::inRandomOrder()->first()?->id ?? Lokasi::factory(),
            // kode_peminjaman will be generated automatically by the model
            'jumlah' => fake()->numberBetween(1, 3),
            'keperluan' => fake()->randomElement([
                'Kegiatan praktikum',
                'Presentasi kelas',
                'Kegiatan ekstrakurikuler',
                'Rapat OSIS',
                'Lomba sekolah',
                'Kegiatan pembelajaran',
                'Ujian praktik',
                'Workshop siswa',
            ]),
            'tgl_pinjam' => $tglPinjam,
            'tgl_kembali' => $tglKembali,
            'status' => fake()->randomElement(['pending', 'disetujui', 'sedang_dipinjam', 'selesai']),
            'petugas_id' => null,
        ];
    }

    public function pending(): static
    {
        return $this->state(fn(array $attributes) => [
            'status' => 'pending',
            'petugas_id' => null,
            'tgl_pinjam' => now()->addDays(fake()->numberBetween(1, 7)),
            'tgl_kembali' => now()->addDays(fake()->numberBetween(8, 14)),
        ]);
    }

    public function approved(): static
    {
        return $this->state(fn(array $attributes) => [
            'status' => 'disetujui',
            'petugas_id' => User::where('role', 'petugas')->inRandomOrder()->first()?->id,
            'tgl_pinjam' => now()->addDays(fake()->numberBetween(1, 3)),
            'tgl_kembali' => now()->addDays(fake()->numberBetween(4, 10)),
        ]);
    }

    public function onLoan(): static
    {
        return $this->state(fn(array $attributes) => [
            'status' => 'sedang_dipinjam',
            'petugas_id' => User::where('role', 'petugas')->inRandomOrder()->first()?->id,
            'tgl_pinjam' => fake()->dateTimeBetween('-30 days', '-1 day'),
            'tgl_kembali' => fake()->dateTimeBetween('now', '+14 days'),
        ]);
    }

    public function completed(): static
    {
        $tglPinjam = fake()->dateTimeBetween('-6 months', '-30 days');
        $tglKembali = (clone $tglPinjam)->modify('+' . fake()->numberBetween(3, 14) . ' days');

        return $this->state(fn(array $attributes) => [
            'status' => 'selesai',
            'petugas_id' => User::where('role', 'petugas')->inRandomOrder()->first()?->id,
            'tgl_pinjam' => $tglPinjam,
            'tgl_kembali' => $tglKembali,
        ]);
    }

    public function rejected(): static
    {
        return $this->state(fn(array $attributes) => [
            'status' => 'ditolak',
            'petugas_id' => User::where('role', 'petugas')->inRandomOrder()->first()?->id,
        ]);
    }
}
