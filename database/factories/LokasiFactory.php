<?php

namespace Database\Factories;

use App\Models\Departemen;
use App\Models\Lokasi;
use Illuminate\Database\Eloquent\Factories\Factory;

class LokasiFactory extends Factory
{
    protected $model = Lokasi::class;

    public function definition(): array
    {
        return [
            'nama_lokasi' => fake()->city(),
            'departemen_id' => Departemen::factory(),
            'jam_operasional_buka' => '08:00',
            'jam_operasional_tutup' => '16:00',
            'durasi_pinjam_max_hari' => 3,
        ];
    }
}
