<?php

use App\Models\User;
use App\Models\Sarpras;
use App\Models\Peminjaman;
use App\Models\Departemen;
use App\Models\Lokasi;
use App\Models\Category;
use Illuminate\Foundation\Testing\RefreshDatabase;

use function Pest\Laravel\actingAs;
use function Pest\Laravel\post;

uses(RefreshDatabase::class);

beforeEach(function () {
    // Set time to a Monday to avoid weekend restrictions
    // 2026-02-09 is a Monday
    \Carbon\Carbon::setTestNow('2026-02-09 10:00:00');

    // Setup common data
    $this->departemen = Departemen::factory()->create();
    $this->lokasi = Lokasi::factory()->create(['departemen_id' => $this->departemen->id]);
    $this->category = Category::factory()->create();

    // Create 'verified' user
    $this->user = User::factory()->create([
        'email_verified_at' => now(),
        'role' => 'user'
    ]);
});

afterEach(function () {
    \Carbon\Carbon::setTestNow(); // Reset time
});

test('Scenario 1 & 2: Prevents double booking for single stock item (Exact & Partial Overlap)', function () {
    $sarpras = Sarpras::factory()->create([
        'category_id' => $this->category->id,
    ]);

    \App\Models\SarprasUnit::factory()->count(1)->create([
        'sarpras_id' => $sarpras->id,
        'lokasi_id' => $this->lokasi->id,
        'status' => 'available'
    ]);

    $startA = now()->addDays(1)->format('Y-m-d');
    $endA = now()->addDays(3)->format('Y-m-d');

    // Booking A: Day 1-3
    Peminjaman::create([
        'user_id' => $this->user->id,
        'sarpras_id' => $sarpras->id,
        'jumlah' => 1,
        'tgl_pinjam' => $startA,
        'tgl_kembali' => $endA,
        'status' => Peminjaman::STATUS_MENUNGGU,
        'kode_peminjaman' => 'TEST-1',
        'lokasi_asal_id' => $this->lokasi->id,
        'keperluan' => 'Test A',
    ]);

    // Booking B: Day 2-4 (Overlap) -> Should Fail
    $startB = now()->addDays(2)->format('Y-m-d');
    $endB = now()->addDays(4)->format('Y-m-d');

    $response = actingAs($this->user)->post(route('peminjaman.store'), [
        'sarpras_id' => $sarpras->id,
        'jumlah' => 1,
        'tgl_pinjam' => $startB,
        'tgl_kembali_rencana' => $endB,
        'tujuan_peminjaman' => 'Overlap Attempt',
    ]);

    $response->assertSessionHasErrors(['message']);
});

test('Scenario 3: Allows adjacent booking (No Overlap)', function () {
    $sarpras = Sarpras::factory()->create([
        'category_id' => $this->category->id,
    ]);

    \App\Models\SarprasUnit::factory()->count(1)->create([
        'sarpras_id' => $sarpras->id,
        'lokasi_id' => $this->lokasi->id,
        'status' => 'available'
    ]);

    // Booking C: Day 4-5 (Fri-Sat) - Wait, Sat is weekend.
    // Let's use Day 0-1 (Mon-Tue) for A, and Day 2-3 (Wed-Thu) for C.
    // But A is already defined as Day 1-3 (Tue-Thu).
    // So C can be Day 4-5 (Fri-Sat) -> Sat is bad.
    // Let's make A: Day 0-1 (Mon-Tue).
    // And C: Day 2-3 (Wed-Thu).

    // START REDEFINITION OF SCENARIO 3 DATES
    // Overwrite A creation or just use new offsets that fit in Mon-Fri (5 days).
    // A: Day 0-1 (Mon-Tue).
    // C: Day 2-3 (Wed-Thu).

    // We need to recreate logic here or change globally?
    // Let's just change the offsets for THIS test.
    // But A is created inside the test.

    // Redefine A dates:
    $startA = now()->format('Y-m-d'); // Mon
    $endA = now()->addDays(1)->format('Y-m-d'); // Tue

    // Booking A: Day 0-1
    Peminjaman::create([
        'user_id' => $this->user->id,
        'sarpras_id' => $sarpras->id,
        'jumlah' => 1,
        'tgl_pinjam' => $startA,
        'tgl_kembali' => $endA,
        'status' => Peminjaman::STATUS_MENUNGGU,
        'kode_peminjaman' => 'TEST-1',
        'lokasi_asal_id' => $this->lokasi->id,
        'keperluan' => 'Test A',
    ]);

    // Booking C: Day 2-3 (Wed-Thu)
    $startC = now()->addDays(2)->format('Y-m-d');
    $endC = now()->addDays(3)->format('Y-m-d');

    $response = actingAs($this->user)->post(route('peminjaman.store'), [
        'sarpras_id' => $sarpras->id,
        'jumlah' => 1,
        'tgl_pinjam' => $startC,
        'tgl_kembali_rencana' => $endC,
        'tujuan_peminjaman' => 'Adjacent Success',
    ]);

    $response->assertSessionHasNoErrors();
    $response->assertRedirect(route('peminjaman.index'));
});

test('Scenario 4: Stock 2 Logic', function () {
    $sarpras = Sarpras::factory()->create([
        'category_id' => $this->category->id,
    ]);

    \App\Models\SarprasUnit::factory()->count(2)->create([
        'sarpras_id' => $sarpras->id,
        'lokasi_id' => $this->lokasi->id,
        'status' => 'available'
    ]);

    $start = now()->addDays(1)->format('Y-m-d');
    $end = now()->addDays(3)->format('Y-m-d');

    // Booking A: 1 unit, Day 1-3
    Peminjaman::create([
        'user_id' => $this->user->id,
        'sarpras_id' => $sarpras->id,
        'jumlah' => 1,
        'tgl_pinjam' => $start,
        'tgl_kembali' => $end,
        'status' => Peminjaman::STATUS_MENUNGGU,
        'kode_peminjaman' => 'TEST-1',
        'lokasi_asal_id' => $this->lokasi->id,
        'keperluan' => 'Test A',
    ]);

    // Booking B: 1 unit, Day 1-3 -> Should Succeed
    $responseB = actingAs($this->user)->post(route('peminjaman.store'), [
        'sarpras_id' => $sarpras->id,
        'jumlah' => 1,
        'tgl_pinjam' => $start,
        'tgl_kembali_rencana' => $end,
        'tujuan_peminjaman' => 'Booking B',
    ]);

    $responseB->assertSessionHasNoErrors();

    // Booking C: 1 unit, Day 1-3 -> Should Fail
    $responseC = actingAs($this->user)->post(route('peminjaman.store'), [
        'sarpras_id' => $sarpras->id,
        'jumlah' => 1,
        'tgl_pinjam' => $start,
        'tgl_kembali_rencana' => $end,
        'tujuan_peminjaman' => 'Booking C',
    ]);

    $responseC->assertSessionHasErrors(['message']);
});
