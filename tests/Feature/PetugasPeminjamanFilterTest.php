<?php

namespace Tests\Feature;

use App\Models\Peminjaman;
use App\Models\Sarpras;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;
use Inertia\Testing\AssertableInertia as Assert;

class PetugasPeminjamanFilterTest extends TestCase
{
    use RefreshDatabase;

    public function setUp(): void
    {
        parent::setUp();
        // RoleSeeder might not be needed if we set role string directly
        // $this->seed(\Database\Seeders\RoleSeeder::class); 
    }

    public function test_petugas_can_view_peminjaman_index_with_correct_component()
    {
        $petugas = User::factory()->create(['role' => 'petugas']);

        $this->actingAs($petugas)
            ->get(route('peminjaman.index'))
            ->assertStatus(200)
            ->assertInertia(
                fn(Assert $page) => $page
                    ->component('petugas/peminjaman/index')
            );
    }

    public function test_admin_views_admin_component()
    {
        $admin = User::factory()->create(['role' => 'admin']);

        $this->actingAs($admin)
            ->get(route('peminjaman.index'))
            ->assertStatus(200)
            ->assertInertia(
                fn(Assert $page) => $page
                    ->component('admin/peminjaman/index')
            );
    }

    public function test_filtering_by_status()
    {
        $petugas = User::factory()->create(['role' => 'petugas']);

        // Create sarpras first as it's required for peminjaman
        $sarpras = Sarpras::factory()->create();

        // Ensure Users exist for the loans
        $user1 = User::factory()->create();
        $user2 = User::factory()->create();

        $peminjamanPending = Peminjaman::factory()->create([
            'status' => 'pending',
            'sarpras_id' => $sarpras->id,
            'user_id' => $user1->id
        ]);

        $peminjamanApproved = Peminjaman::factory()->create([
            'status' => 'disetujui',
            'sarpras_id' => $sarpras->id,
            'user_id' => $user2->id
        ]);

        $response = $this->actingAs($petugas)
            ->get(route('peminjaman.index', ['status' => 'pending']));

        $response->assertInertia(
            fn(Assert $page) => $page
                ->component('petugas/peminjaman/index')
                ->has('peminjaman.data', 1)
                ->where('peminjaman.data.0.status', 'pending')
                ->where('peminjaman.data.0.id', $peminjamanPending->id)
        );
    }

    public function test_filtering_by_date()
    {
        $petugas = User::factory()->create(['role' => 'petugas']);
        $sarpras = Sarpras::factory()->create();
        $user = User::factory()->create();

        // Peminjaman yesterday
        $yesterday = now()->subDay()->format('Y-m-d');
        $today = now()->format('Y-m-d');

        Peminjaman::factory()->create([
            'tgl_pinjam' => $yesterday,
            'status' => 'pending',
            'sarpras_id' => $sarpras->id,
            'user_id' => $user->id
        ]);

        // Peminjaman today
        $peminjamanToday = Peminjaman::factory()->create([
            'tgl_pinjam' => $today,
            'status' => 'pending',
            'sarpras_id' => $sarpras->id,
            'user_id' => $user->id
        ]);

        // Filter for ONLY today
        $response = $this->actingAs($petugas)
            ->get(route('peminjaman.index', [
                'start_date' => $today,
                'end_date' => $today
            ]));

        $response->assertInertia(
            fn(Assert $page) => $page
                ->has('peminjaman.data', 1)
                ->where('peminjaman.data.0.id', $peminjamanToday->id)
        );
    }
    public function test_filtering_with_empty_status_returns_all()
    {
        $petugas = User::factory()->create(['role' => 'petugas']);
        $sarpras = Sarpras::factory()->create();
        $user = User::factory()->create();

        Peminjaman::factory()->create(['status' => 'pending', 'sarpras_id' => $sarpras->id, 'user_id' => $user->id]);
        Peminjaman::factory()->create(['status' => 'disetujui', 'sarpras_id' => $sarpras->id, 'user_id' => $user->id]);

        $response = $this->actingAs($petugas)
            ->get(route('peminjaman.index', ['status' => '']));

        $response->assertInertia(
            fn(Assert $page) => $page
                ->has('peminjaman.data', 2)
        );
    }
}
