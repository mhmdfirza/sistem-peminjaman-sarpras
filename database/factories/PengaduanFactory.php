<?php

namespace Database\Factories;

use App\Models\Departemen;
use App\Models\Pengaduan;
use App\Models\Sarpras;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class PengaduanFactory extends Factory
{
    protected $model = Pengaduan::class;

    public function definition(): array
    {
        $status = fake()->randomElement(['open', 'in_progress', 'resolved', 'closed']);

        $judulTemplates = [
            'Kerusakan pada %s',
            '%s tidak berfungsi',
            'Perbaikan %s diperlukan',
            'Keluhan %s',
            'Masalah pada %s',
        ];

        $deskripsiTemplates = [
            'Barang mengalami kerusakan dan perlu diperbaiki segera.',
            'Tidak dapat digunakan dengan normal, mohon segera ditindaklanjuti.',
            'Ada masalah teknis yang mengganggu penggunaan.',
            'Perlu pengecekan dan perbaikan oleh teknisi.',
            'Kondisi barang menurun dan memerlukan maintenance.',
        ];

        $barang = Sarpras::inRandomOrder()->first();
        $judul = sprintf(
            fake()->randomElement($judulTemplates),
            $barang?->nama ?? 'Alat'
        );

        return [
            'user_id' => User::where('role', '!=', 'admin')->inRandomOrder()->first()?->id ?? User::factory(),
            'departemen_id' => Departemen::inRandomOrder()->first()?->id,
            'barang_id' => $barang?->id,
            'petugas_id' => $status !== 'open'
                ? User::where('role', 'petugas')->inRandomOrder()->first()?->id
                : null,
            'judul' => $judul,
            'deskripsi' => fake()->randomElement($deskripsiTemplates),
            'lokasi' => fake()->randomElement([
                'Lab Komputer',
                'Ruang Kelas',
                'Perpustakaan',
                'Aula',
                'Lapangan',
            ]),
            'image' => null,
            'status' => $status,
            'progress' => $this->generateProgress($status),
        ];
    }

    private function generateProgress(string $status): array
    {
        if ($status === 'open') {
            return []; // Return empty array instead of null
        }

        $progress = [
            [
                'tanggal' => fake()->dateTimeBetween('-30 days', '-20 days')->format('Y-m-d'),
                'keterangan' => 'Pengaduan diterima dan sedang diverifikasi',
                'petugas' => 'Petugas',
            ],
        ];

        if (in_array($status, ['in_progress', 'resolved', 'closed'])) {
            $progress[] = [
                'tanggal' => fake()->dateTimeBetween('-19 days', '-10 days')->format('Y-m-d'),
                'keterangan' => 'Sedang dalam proses perbaikan',
                'petugas' => 'Teknisi',
            ];
        }

        if (in_array($status, ['resolved', 'closed'])) {
            $progress[] = [
                'tanggal' => fake()->dateTimeBetween('-9 days', '-1 day')->format('Y-m-d'),
                'keterangan' => 'Perbaikan selesai',
                'petugas' => 'Teknisi',
            ];
        }

        return $progress;
    }

    public function open(): static
    {
        return $this->state(fn(array $attributes) => [
            'status' => 'open',
            'petugas_id' => null,
            'progress' => [], // Empty array instead of null
        ]);
    }

    public function inProgress(): static
    {
        return $this->state(fn(array $attributes) => [
            'status' => 'in_progress',
            'petugas_id' => User::where('role', 'petugas')->inRandomOrder()->first()?->id,
        ]);
    }

    public function resolved(): static
    {
        return $this->state(fn(array $attributes) => [
            'status' => 'resolved',
            'petugas_id' => User::where('role', 'petugas')->inRandomOrder()->first()?->id,
        ]);
    }
}
