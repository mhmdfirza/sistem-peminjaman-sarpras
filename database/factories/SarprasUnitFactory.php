<?php

namespace Database\Factories;

use App\Models\Lokasi;
use App\Models\Sarpras;
use App\Models\SarprasUnit;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SarprasUnit>
 */
class SarprasUnitFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $sarpras = Sarpras::inRandomOrder()->first();
        if (!$sarpras) {
            $sarpras = Sarpras::factory()->create();
        }

        $lokasi = Lokasi::inRandomOrder()->first();
        if (!$lokasi) {
            $lokasi = Lokasi::factory()->create();
        }

        return [
            'sarpras_id' => $sarpras->id,
            'kode_inventaris' => 'INV-' . strtoupper(fake()->bothify('??###-####')),
            'qr_code_path' => null,
            'lokasi_id' => $lokasi->id,
            'kondisi' => fake()->randomElement(['baik', 'rusak_ringan', 'rusak_berat']),
            'status' => fake()->randomElement(['available', 'on_loan', 'maintenance']),
            'tanggal_perolehan' => fake()->date(),
            'sumber_dana' => fake()->randomElement(['APBN', 'BOP', 'Komite', 'Hibah']),
            'harga_perolehan' => fake()->randomFloat(2, 50000, 20000000),
            'tanggal_maintenance' => fake()->optional()->date(),
            'catatan' => fake()->optional()->sentence(),
            'parent_id' => null,
        ];
    }
}
