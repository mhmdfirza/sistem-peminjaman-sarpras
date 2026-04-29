<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Lokasi;
use App\Models\Sarpras;
use App\Models\SarprasUnit;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SarprasBulkCreateTest extends TestCase
{
    use RefreshDatabase;

    protected $user;

    protected function setUp(): void
    {
        parent::setUp();

        $this->user = User::factory()->create(['role' => 'admin']);

        Category::factory()->create(['nama_kategori' => 'Elektronik']);
        Lokasi::factory()->create();
    }

    public function test_can_access_index()
    {
        $sarpras = Sarpras::factory()->create();
        SarprasUnit::create([
            'sarpras_id' => $sarpras->id,
            'kode_inventaris' => 'TEST-001',
            'lokasi_id' => Lokasi::first()->id,
            'kondisi' => 'baik',
            'status' => 'available',
        ]);

        $response = $this->actingAs($this->user)->get(route('sarpras.index'));
        $response->assertStatus(200);

        // Assert items structure contains jumlah_stok
        $response->assertInertia(
            fn($page) => $page
                ->component('admin/sarpras/index')
                ->has('sarpras.data.0.jumlah_stok')
        );
    }

    public function test_store_creates_units_when_quantity_provided()
    {
        $lokasi = Lokasi::first();

        $data = [
            'kode' => 'LAP-001',
            'nama' => 'Laptop Gaming',
            'category_id' => Category::first()->id,
            'keterangan' => 'asset',
            'jumlah_stok' => 3,
            'lokasi_id' => $lokasi->id,
            'kondisi_saat_ini' => 'baik',
            'status' => 'tersedia',
            'confirmed' => true,
        ];

        $response = $this->actingAs($this->user)
            ->post(route('sarpras.store'), $data);

        $response->assertSessionHasNoErrors();

        $sarpras = Sarpras::where('kode', 'LAP-001')->first();
        $this->assertNotNull($sarpras);
        $this->assertEquals(3, $sarpras->units()->count());

        $this->assertDatabaseHas('sarpras_units', ['kode_inventaris' => 'LAP-001-001']);
        $this->assertDatabaseHas('sarpras_units', ['kode_inventaris' => 'LAP-001-003']);
    }

    public function test_update_adds_units_when_tambah_stok_provided()
    {
        $lokasi = Lokasi::first();
        $sarpras = Sarpras::factory()->create(['kode' => 'MEJA']);

        // Initial unit
        SarprasUnit::create([
            'sarpras_id' => $sarpras->id,
            'kode_inventaris' => 'MEJA-001',
            'lokasi_id' => $lokasi->id,
            'kondisi' => 'baik',
            'status' => 'available',
        ]);

        $data = [
            'kode' => 'MEJA',
            'nama' => $sarpras->nama,
            'category_id' => $sarpras->category_id,
            'keterangan' => 'asset',
            'tambah_stok' => 2,
            'lokasi_id' => $lokasi->id,
            'kondisi_saat_ini' => 'baik',
            'status' => 'tersedia',
            'confirmed' => true,
        ];

        $response = $this->actingAs($this->user)
            ->put(route('sarpras.update', $sarpras->id), $data);

        $response->assertSessionHasNoErrors();

        $this->assertEquals(3, $sarpras->units()->count());
        $this->assertDatabaseHas('sarpras_units', ['kode_inventaris' => 'MEJA-002']);
        $this->assertDatabaseHas('sarpras_units', ['kode_inventaris' => 'MEJA-003']);
    }
    public function test_get_items_returns_correct_json_structure()
    {
        $sarpras = Sarpras::factory()->create();
        $unit = SarprasUnit::create([
            'sarpras_id' => $sarpras->id,
            'kode_inventaris' => 'TEST-UNIT-001',
            'lokasi_id' => Lokasi::first()->id,
            'kondisi' => 'baik',
            'status' => 'available',
        ]);

        $response = $this->actingAs($this->user)
            ->get(route('sarpras.items.index', $sarpras->id));

        $response->assertStatus(200)
            ->assertJsonStructure([
                'items' => [
                    '*' => [
                        'id',
                        'kode_inventaris',
                        'kondisi',
                        'lokasi_id',
                        'status'
                    ]
                ]
            ])
            ->assertJsonFragment([
                'kode_inventaris' => 'TEST-UNIT-001',
                'kondisi' => 'baik',
            ]);
    }
    public function test_bulk_delete_and_update_items()
    {
        $this->withoutMiddleware(\App\Http\Middleware\EnsureActionConfirmed::class);
        $sarpras = Sarpras::factory()->create();
        $units = collect();

        for ($i = 0; $i < 3; $i++) {
            $units->push(SarprasUnit::create([
                'sarpras_id' => $sarpras->id,
                'kode_inventaris' => 'TEST-BULK-' . $i,
                'lokasi_id' => Lokasi::first()->id,
                'kondisi' => 'baik',
                'status' => 'available',
            ]));
        }

        $unitIds = $units->pluck('id')->toArray();

        // 1. Bulk Update Condition
        $response = $this->actingAs($this->user)
            ->post(route('sarpras.items.bulk-update'), [
                'unit_ids' => $unitIds,
                'action' => 'condition',
                'value' => 'rusak_ringan',
                'confirmed' => true,
            ]);

        if ($response->exception) {
            dump($response->exception->getMessage());
            dump($response->json());
        }
        $response->assertSessionHasNoErrors();

        foreach ($unitIds as $id) {
            $this->assertDatabaseHas('sarpras_units', ['id' => $id, 'kondisi' => 'rusak_ringan']);
        }

        // 2. Bulk Delete
        $response = $this->actingAs($this->user)
            ->post(route('sarpras.items.bulk-delete'), [
                'unit_ids' => $unitIds,
                'confirmed' => true,
            ]);

        $response->assertSessionHasNoErrors();

        foreach ($unitIds as $id) {
            $this->assertSoftDeleted('sarpras_units', ['id' => $id]);
        }
    }
}
