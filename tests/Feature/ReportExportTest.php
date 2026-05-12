<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Peminjaman;
use App\Models\Sarpras;
use App\Models\Category;
use App\Models\Lokasi;
use App\Models\Departemen;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ReportExportTest extends TestCase
{
    use RefreshDatabase;

    protected $admin;

    protected function setUp(): void
    {
        parent::setUp();

        $this->seed(); // Seed roles and permissions if needed, or just creating roles manually

        // Create admin user
        $this->admin = User::factory()->create([
            'role' => 'admin',
        ]);

        // Setup necessary data for export
        $category = Category::factory()->create();
        $location = Lokasi::factory()->create();
        $department = Departemen::factory()->create();
        $sarpras = Sarpras::factory()->create([
            'category_id' => $category->id,
            'merk' => 'Test Merk',
            'spesifikasi' => 'Test Spec',
        ]);

        Peminjaman::factory()->create([
            'user_id' => $this->admin->id,
            'sarpras_id' => $sarpras->id,
            'lokasi_asal_id' => $location->id,
            'status' => 'pending',
            'tgl_pinjam' => now(),
            'tgl_kembali' => now()->addDays(3),
        ]);
    }

    public function test_admin_can_export_peminjaman_pdf()
    {
        $this->withoutExceptionHandling();
        $response = $this->actingAs($this->admin)
            ->get(route('laporan.export-pdf', ['type' => 'peminjaman']));

        $response->assertStatus(200);
        $response->assertHeader('content-type', 'application/pdf');
        $response->assertHeader('content-disposition', 'attachment; filename="peminjaman-' . now()->format('Y-m-d') . '.pdf"');
    }

    public function test_admin_can_export_peminjaman_excel()
    {
        $this->withoutExceptionHandling();
        $response = $this->actingAs($this->admin)
            ->get(route('laporan.export-excel', ['type' => 'peminjaman']));

        $response->assertStatus(200);
        $response->assertHeader('content-type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        $response->assertHeader('content-disposition', 'attachment; filename="peminjaman-' . now()->format('Y-m-d') . '.xlsx"');
    }
}
