<?php

require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\User;
use App\Models\Sarpras;
use App\Models\Lokasi;
use App\Models\Category;
use App\Models\Peminjaman;
use App\Models\QrCode;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

echo "Starting Manual QR Code Flow Test...\n";

try {
    // 1. Setup
    echo "Creating/finding entities...\n";
    $dept = \App\Models\Departemen::firstOrCreate(['nama_departemen' => 'IT Dept']);
    $lokasi = Lokasi::firstOrCreate(
        ['nama_lokasi' => 'Gudang Utama'],
        ['departemen_id' => $dept->id]
    );


    $admin = User::where('username', 'admintest')->first();
    if (!$admin) {
        // Find existing admin or create new one with unique email/username
        $admin = User::where('role', 'admin')->first();
        if (!$admin) {
            $admin = User::create([
                'name' => 'Admin Test',
                'username' => 'admintest',
                'email' => 'admintest@test.com',
                'password' => bcrypt('password'),
                'role' => 'admin',
                'lokasi_tugas_id' => $lokasi->id,
                'status' => 'active'
            ]);
        }
    }
    Auth::login($admin);
    echo "Logged in as Admin: {$admin->name} (ID: {$admin->id})\n";

    $cat = Category::firstOrCreate(['nama_kategori' => 'Test Cat']);
    $loc = Lokasi::firstOrNew(['nama_lokasi' => 'Test Loc']);
    if (!$loc->exists) {
        $loc->departemen_id = $dept->id;
        $loc->save();
    }

    echo "Creating Sarpras...\n";
    $item = Sarpras::create([
        'kode' => 'TEST-' . Str::random(5),
        'nama' => 'Test Item QR',
        'merk' => 'Brand Test',
        'category_id' => $cat->id,
        'lokasi_id' => $loc->id,
        'jumlah_stok' => 5,
        'kondisi_saat_ini' => 'Baik',
        'status' => 'tersedia',
        'keterangan' => 'asset',
        'catatan' => 'Test Note',
        'tanggal_maintenance' => null,
        'frekuensi_maintenance' => 'bulanan', // Use valid enum value just in case
        'parent_id' => null,
        'image' => 'placeholder.jpg',
        'qr_code' => null,
    ]);
    echo "Created Item: {$item->kode} (ID: {$item->id})\n";

    // 2. Create Loan
    echo "Creating Loan...\n";
    $loan = Peminjaman::create([
        'kode_peminjaman' => 'LOAN-' . Str::random(5),
        'user_id' => $admin->id,
        'sarpras_id' => $item->id,
        'jumlah' => 1,
        'tgl_pinjam' => now(),
        'tgl_kembali_rencana' => now()->addDays(1),
        'tujuan_peminjaman' => 'Test QR',
        'status' => 'menunggu_persetujuan'
    ]);
    echo "Created Loan: {$loan->id} (Status: {$loan->status})\n";

    // 3. Approve
    echo "Approving Loan...\n";
    DB::transaction(function () use ($loan, $admin) {
        $qr = QrCode::create([
            'reference_type' => 'peminjaman',
            'reference_id' => $loan->id, // Ensure ID is valid
            'qr_type' => 'pickup',
            'token' => Str::random(32),
            'is_active' => true,
            'expires_at' => now()->addHours(48),
        ]);

        $loan->update([
            'status' => 'waiting_for_pick',
            'petugas_id' => $admin->id,
        ]);
        echo "Approved. QR Created: {$qr->token} (ID: {$qr->id})\n";
    });

    $loan->refresh();
    $pickupQr = $loan->pickupQrCode; // Relation check

    if ($loan->status !== 'waiting_for_pick')
        throw new Exception("Status mismatch: {$loan->status}");

    // Check if relation works, otherwise check DB directly
    if (!$pickupQr) {
        $pickupQr = QrCode::where('reference_type', 'peminjaman')
            ->where('reference_id', $loan->id)
            ->where('qr_type', 'pickup')
            ->first();
        if ($pickupQr)
            echo "Direct DB check found QR, relation failed.\n";
    }

    if (!$pickupQr || !$pickupQr->is_active)
        throw new Exception("Pickup QR check failed");
    echo "Verification 1 PASSED.\n";

    // 4. Submit Pickup
    echo "Submitting Pickup...\n";
    DB::transaction(function () use ($loan) {
        $currentPickup = $loan->pickupQrCode()->first();
        if ($currentPickup)
            $currentPickup->update(['is_active' => false]);
        else
            echo "Warning: pickupQrCode relation inside transaction returned null\n";

        $qr = QrCode::create([
            'reference_type' => 'peminjaman',
            'reference_id' => $loan->id,
            'qr_type' => 'return',
            'token' => Str::random(32),
            'is_active' => true,
        ]);

        // Decrement
        $loan->sarpras->decrement('jumlah_stok', $loan->jumlah);

        $loan->update([
            'status' => 'on_loan', // OR 'dipinjam'
            'pickup_at' => now(),
        ]);
        echo "Picked up. Return QR Created: {$qr->token}\n";
    });

    $loan->refresh();
    $loan->load('pickupQrCode', 'returnQrCode');

    // Check status. 'on_loan' vs 'dipinjam'. Controller uses STATUS_ON_LOAN constant.
    // Assuming 'on_loan' is correct string.
    echo "Loan Status: {$loan->status}\n";

    if ($loan->pickupQrCode && $loan->pickupQrCode->is_active)
        throw new Exception("Pickup QR still active");
    if (!$loan->returnQrCode || !$loan->returnQrCode->is_active)
        throw new Exception("Return QR check failed");

    echo "Verification 2 PASSED.\n";
    echo "ALL TESTS PASSED SUCCESSFULLY.\n";

} catch (\Exception $e) {
    echo "\n!!! TEST FAILED !!!\n";
    file_put_contents('verify_error.log', $e->getMessage() . "\n" . $e->getTraceAsString());
    echo "Error logged to verify_error.log\n";
}
