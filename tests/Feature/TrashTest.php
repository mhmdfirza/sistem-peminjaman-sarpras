<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Sarpras;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Tests\TestCase;

class TrashTest extends TestCase
{
    use RefreshDatabase;

    protected $admin;

    protected function setUp(): void
    {
        parent::setUp();
        // Create dependencies required by SarprasFactory
        \App\Models\Lokasi::factory()->create();
        \App\Models\Category::factory()->create();

        // Create an admin user
        $this->admin = User::factory()->create(['role' => 'admin']);
    }

    public function test_admin_can_view_trash_page()
    {
        $response = $this->actingAs($this->admin)->get(route('trash.index'));

        $response->assertStatus(200);
        $response->assertInertia(
            fn($page) => $page
                ->component('Admin/Trash/Index')
        );
    }

    public function test_soft_deleted_sarpras_appears_in_trash()
    {
        // Create a category first as it is required for Sarpras
        $category = Category::factory()->create();

        // Create a Sarpras item
        $sarpras = Sarpras::factory()->create([
            'category_id' => $category->id,
            'nama' => 'Laptop Rusak',
        ]);

        // Soft delete it
        $sarpras->delete();

        // Check if it appears in trash
        $response = $this->actingAs($this->admin)->get(route('trash.index', ['type' => 'sarpras']));

        $response->assertStatus(200);
        // Assert that the deleted item is in the props
        $response->assertInertia(
            fn($page) => $page
                ->where('trash.data.0.id', $sarpras->id)
                ->where('trash.data.0.nama', 'Laptop Rusak')
        );
    }

    public function test_admin_can_restore_sarpras()
    {
        $category = Category::factory()->create();
        $sarpras = Sarpras::factory()->create(['category_id' => $category->id]);
        $sarpras->delete();

        $response = $this->actingAs($this->admin)
            ->post(route('trash.restore', ['type' => 'sarpras', 'id' => $sarpras->id]));

        $response->assertRedirect();

        // Assert item is restored
        $this->assertDatabaseHas('sarpras', [
            'id' => $sarpras->id,
            'deleted_at' => null,
        ]);
    }

    public function test_admin_can_force_delete_sarpras()
    {
        $category = Category::factory()->create();
        $sarpras = Sarpras::factory()->create(['category_id' => $category->id]);
        $sarpras->delete();

        $response = $this->actingAs($this->admin)
            ->delete(route('trash.force-delete', ['type' => 'sarpras', 'id' => $sarpras->id]));

        $response->assertRedirect();

        // Assert item is permanently deleted
        $this->assertDatabaseMissing('sarpras', [
            'id' => $sarpras->id,
        ]);
    }
}
