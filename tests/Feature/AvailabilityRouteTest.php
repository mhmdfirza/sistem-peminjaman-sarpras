<?php

namespace Tests\Feature;

use App\Models\Peminjaman;
use App\Models\Sarpras;
use App\Models\SarprasUnit;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AvailabilityRouteTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_access_availability_dates()
    {
        // 1. Create User
        $user = User::factory()->create(['role' => 'user']);

        // 2. Create Sarpras
        $sarpras = Sarpras::factory()->create();
        $unit = SarprasUnit::factory()->create([
            'sarpras_id' => $sarpras->id,
            'status' => 'available'
        ]);

        // 3. Hit the endpoint
        $response = $this->actingAs($user)
            ->postJson(route('peminjaman.check-availability-dates', $sarpras->id), [
                'month' => now()->month,
                'year' => now()->year,
            ]);

        // 4. Assert 200 OK
        $response->assertStatus(200);
        $response->assertJson([]); // Should be empty initially
    }

    public function test_unavailable_dates_returned()
    {
        $user = User::factory()->create(['role' => 'user']);
        $sarpras = Sarpras::factory()->create();
        SarprasUnit::factory()->create([
            'sarpras_id' => $sarpras->id,
            'status' => 'available'
        ]);

        // Create a loan that overlaps with today
        Peminjaman::create([
            'user_id' => $user->id,
            'sarpras_id' => $sarpras->id,
            'jumlah' => 1,
            'tgl_pinjam' => now()->format('Y-m-d'),
            'tgl_kembali' => now()->addDays(2)->format('Y-m-d'),
            'status' => 'pending',
            'keperluan' => 'Testing',
            'kode_peminjaman' => 'TEST-001',
        ]);

        $response = $this->actingAs($user)
            ->postJson(route('peminjaman.check-availability-dates', $sarpras->id), [
                'month' => now()->month,
                'year' => now()->year,
            ]);

        $response->assertStatus(200);
        // Should contain today's date
        $response->assertJsonFragment([now()->format('Y-m-d')]);
    }

    public function test_check_availability_endpoint_access()
    {
        $user = User::factory()->create(['role' => 'user']);
        $sarpras = Sarpras::factory()->create();
        SarprasUnit::factory()->create([
            'sarpras_id' => $sarpras->id,
            'status' => 'available'
        ]);

        // Hit the general availability check
        $response = $this->actingAs($user)
            ->postJson(route('peminjaman.check-availability'), [
                'sarpras_id' => $sarpras->id,
                'tgl_pinjam' => now()->addWeek()->format('Y-m-d'),
                'tgl_kembali' => now()->addWeek()->addDay()->format('Y-m-d'),
                'jumlah' => 1,
            ]);

        $response->assertStatus(200);
        $response->assertJson(['message' => 'Barang tersedia.']);
    }
}
