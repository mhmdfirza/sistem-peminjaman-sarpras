<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Sarpras;
use App\Models\SarprasUnit;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class SarprasItemAutoCodeTest extends TestCase
{
    use RefreshDatabase;

    protected $user;

    protected function setUp(): void
    {
        parent::setUp();

        // Create admin user for authentication with simple role column
        $this->user = User::factory()->create(['role' => 'admin']);

        // Ensure category exists
        Category::factory()->create(['nama_kategori' => 'Elektronik']);
    }

    public function test_it_generates_first_code_correctly()
    {
        $sarpras = Sarpras::factory()->create([
            'kode' => 'LAP',
        ]);

        $response = $this->actingAs($this->user)
            ->get(route('sarpras.items.next-code', $sarpras->id));

        $response->assertStatus(200)
            ->assertJson(['next_code' => 'LAP-001']);
    }

    public function test_it_increments_code_correctly()
    {
        $sarpras = Sarpras::factory()->create([
            'kode' => 'LAP',
        ]);

        // Create existing unit
        SarprasUnit::factory()->create([
            'sarpras_id' => $sarpras->id,
            'kode_inventaris' => 'LAP-001',
        ]);

        $response = $this->actingAs($this->user)
            ->get(route('sarpras.items.next-code', $sarpras->id));

        $response->assertStatus(200)
            ->assertJson(['next_code' => 'LAP-002']);
    }

    public function test_it_handles_existing_gaps_or_custom_codes()
    {
        $sarpras = Sarpras::factory()->create([
            'kode' => 'LAP',
        ]);

        // Create units with gap
        SarprasUnit::factory()->create([
            'sarpras_id' => $sarpras->id,
            'kode_inventaris' => 'LAP-001',
        ]);

        SarprasUnit::factory()->create([
            'sarpras_id' => $sarpras->id,
            'kode_inventaris' => 'LAP-005',
        ]);

        // Should generate 006 because logic looks at last one sorted
        $response = $this->actingAs($this->user)
            ->get(route('sarpras.items.next-code', $sarpras->id));

        $response->assertStatus(200)
            ->assertJson(['next_code' => 'LAP-006']);
    }

    public function test_it_generates_unique_code_if_collision_detected()
    {
        $sarpras = Sarpras::factory()->create([
            'kode' => 'LAP',
        ]);

        // Setup:
        // LAP-001
        // LAP-002

        SarprasUnit::factory()->create(['sarpras_id' => $sarpras->id, 'kode_inventaris' => 'LAP-001']);
        SarprasUnit::factory()->create(['sarpras_id' => $sarpras->id, 'kode_inventaris' => 'LAP-002']);

        $response = $this->actingAs($this->user)
            ->get(route('sarpras.items.next-code', $sarpras->id));

        $response->assertStatus(200)
            ->assertJson(['next_code' => 'LAP-003']);
    }
}
