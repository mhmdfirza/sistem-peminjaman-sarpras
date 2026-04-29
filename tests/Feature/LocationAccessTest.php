<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Sarpras;
use App\Models\Lokasi;
use App\Models\Peminjaman;
use App\Models\Category;
use App\Models\Departemen;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class LocationAccessTest extends TestCase
{
    use RefreshDatabase;

    public function test_petugas_can_only_see_items_in_their_location()
    {
        // Setup Data
        $dept = Departemen::create(['nama_departemen' => 'Test Dept']);
        $cat = Category::create(['nama_kategori' => 'Test Cat', 'deskripsi' => 'desc']);

        $locRpl = Lokasi::create([
            'nama_lokasi' => 'RPL Room',
            'departemen_id' => $dept->id,
            'jam_operasional_buka' => '07:00',
            'jam_operasional_tutup' => '16:00',
            'durasi_pinjam_max_hari' => 1
        ]);

        $locTu = Lokasi::create([
            'nama_lokasi' => 'TU Room',
            'departemen_id' => $dept->id,
            'jam_operasional_buka' => '07:00',
            'jam_operasional_tutup' => '16:00',
            'durasi_pinjam_max_hari' => 1
        ]);

        $petugasRpl = User::factory()->create(['role' => 'petugas', 'lokasi_tugas_id' => $locRpl->id]);
        $petugasTu = User::factory()->create(['role' => 'petugas', 'lokasi_tugas_id' => $locTu->id]);
        $admin = User::factory()->create(['role' => 'admin']);

        // Create Items
        $itemRpl = Sarpras::factory()->create(['nama' => 'Item RPL Unique', 'lokasi_id' => $locRpl->id, 'category_id' => $cat->id, 'keterangan' => 'asset']);
        $itemTu = Sarpras::factory()->create(['nama' => 'Item TU Unique', 'lokasi_id' => $locTu->id, 'category_id' => $cat->id, 'keterangan' => 'asset']);

        // Test Petugas RPL View
        $response = $this->actingAs($petugasRpl)->get(route('sarpras.index'));
        $response->assertStatus(200);
        $response->assertSee($itemRpl->nama);
        $response->assertDontSee($itemTu->nama);

        // Test Petugas TU View
        $response = $this->actingAs($petugasTu)->get(route('sarpras.index'));
        $response->assertStatus(200);
        $response->assertSee($itemTu->nama);
        $response->assertDontSee($itemRpl->nama);

        // Test Admin View
        $response = $this->actingAs($admin)->get(route('sarpras.index'));
        $response->assertStatus(200);
        $response->assertSee($itemRpl->nama);
        $response->assertSee($itemTu->nama);
    }

    public function test_petugas_can_only_see_loans_from_their_location()
    {
        // Setup Data (Simplified)
        $dept = Departemen::create(['nama_departemen' => 'Test Dept']);
        $cat = Category::create(['nama_kategori' => 'Test Cat', 'deskripsi' => 'desc']);

        $locRpl = Lokasi::create([
            'nama_lokasi' => 'RPL Room',
            'departemen_id' => $dept->id,
            'jam_operasional_buka' => '07:00',
            'jam_operasional_tutup' => '16:00',
            'durasi_pinjam_max_hari' => 1
        ]);

        $locTu = Lokasi::create([
            'nama_lokasi' => 'TU Room',
            'departemen_id' => $dept->id,
            'jam_operasional_buka' => '07:00',
            'jam_operasional_tutup' => '16:00',
            'durasi_pinjam_max_hari' => 1
        ]);

        $petugasRpl = User::factory()->create(['role' => 'petugas', 'lokasi_tugas_id' => $locRpl->id]);
        $petugasTu = User::factory()->create(['role' => 'petugas', 'lokasi_tugas_id' => $locTu->id]);
        $borrower = User::factory()->create(['role' => 'user']);

        $itemRpl = Sarpras::factory()->create(['lokasi_id' => $locRpl->id, 'category_id' => $cat->id, 'keterangan' => 'asset']);
        $itemTu = Sarpras::factory()->create(['lokasi_id' => $locTu->id, 'category_id' => $cat->id, 'keterangan' => 'asset']);

        // Create Loans
        $loanRpl = Peminjaman::create([
            'kode_peminjaman' => 'PJM-RPL-001',
            'user_id' => $borrower->id,
            'sarpras_id' => $itemRpl->id,
            'lokasi_asal_id' => $locRpl->id,
            'jumlah' => 1,
            'keperluan' => 'Test RPL',
            'tgl_pinjam' => now(),
            'tgl_kembali' => now()->addDay(),
            'status' => 'pending'
        ]);

        $loanTu = Peminjaman::create([
            'kode_peminjaman' => 'PJM-TU-001',
            'user_id' => $borrower->id,
            'sarpras_id' => $itemTu->id,
            'lokasi_asal_id' => $locTu->id,
            'jumlah' => 1,
            'keperluan' => 'Test TU',
            'tgl_pinjam' => now(),
            'tgl_kembali' => now()->addDay(),
            'status' => 'pending'
        ]);

        // Test Petugas RPL View
        $response = $this->actingAs($petugasRpl)->get(route('peminjaman.index'));
        $response->assertStatus(200);
        $response->assertSee($loanRpl->kode_peminjaman);
        $response->assertDontSee($loanTu->kode_peminjaman);

        // Test Petugas TU View
        $response = $this->actingAs($petugasTu)->get(route('peminjaman.index'));
        $response->assertStatus(200);
        $response->assertSee($loanTu->kode_peminjaman);
        $response->assertDontSee($loanRpl->kode_peminjaman);
    }
}
