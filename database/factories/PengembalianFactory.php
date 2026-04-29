<?php

namespace Database\Factories;

use App\Models\Peminjaman;
use App\Models\Pengembalian;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class PengembalianFactory extends Factory
{
    protected $model = Pengembalian::class;

    public function definition(): array
    {
        $kondisi = fake()->randomElement(['baik', 'rusak_ringan', 'rusak_berat', 'hilang']);

        $deskripsiKerusakan = match ($kondisi) {
            'rusak_ringan' => fake()->randomElement([
                'Goresan kecil pada permukaan',
                'Tombol sedikit longgar',
                'Kabel sedikit terkelupas',
                'Casing ada retakan kecil',
            ]),
            'rusak_berat' => fake()->randomElement([
                'Layar pecah total',
                'Tidak bisa menyala',
                'Komponen utama rusak',
                'Body patah',
            ]),
            'hilang' => 'Barang hilang',
            default => null,
        };

        return [
            'peminjaman_id' => Peminjaman::factory(),
            'jumlah_kembali' => 1,
            'tgl_pengembalian' => now(),
            'kondisi_awal' => 'baik',
            'kondisi_saat_pengembalian' => $kondisi,
            'deskripsi_kerusakan' => $deskripsiKerusakan,
            'foto_kondisi' => null,
            'petugas_id' => User::where('role', 'petugas')->inRandomOrder()->first()?->id,
            'items_checklist' => null,
            'is_complete' => true,
            'incomplete_notes' => null,
            'photos' => null,
        ];
    }

    public function good(): static
    {
        return $this->state(fn(array $attributes) => [
            'kondisi_saat_pengembalian' => 'baik',
            'deskripsi_kerusakan' => null,
        ]);
    }

    public function damaged(): static
    {
        return $this->state(fn(array $attributes) => [
            'kondisi_saat_pengembalian' => fake()->randomElement(['rusak_ringan', 'rusak_berat']),
            'deskripsi_kerusakan' => fake()->randomElement([
                'Goresan pada permukaan',
                'Komponen rusak',
                'Tidak berfungsi dengan baik',
                'Ada bagian yang patah',
            ]),
        ]);
    }

    public function lost(): static
    {
        return $this->state(fn(array $attributes) => [
            'kondisi_saat_pengembalian' => 'hilang',
            'deskripsi_kerusakan' => 'Barang hilang',
            'jumlah_kembali' => 0,
        ]);
    }
}
