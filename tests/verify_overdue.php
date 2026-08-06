<?php

require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Peminjaman;
use App\Models\User;
use App\Models\Sarpras;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Str;

echo "Testing Overdue Command...\n";

// 1. Create a loan that is overdue
$user = User::first();
$sarpras = Sarpras::first();

if (!$user || !$sarpras) {
    die("User or Sarpras not found. Run migrations/seeders first.\n");
}

$loan = Peminjaman::create([
    'kode_peminjaman' => 'TEST-OVERDUE-' . Str::random(5),
    'user_id' => $user->id,
    'sarpras_id' => $sarpras->id,
    'lokasi_asal_id' => $sarpras->lokasi_id,
    'jumlah' => 1,
    'tgl_pinjam' => now()->subDays(5),
    'tgl_kembali_rencana' => now()->subDays(1), // Overdue by 1 day
    'tujuan_peminjaman' => 'Test Overdue',
    'status' => Peminjaman::STATUS_ON_LOAN,
]);

echo "Created Loan {$loan->kode_peminjaman} with status {$loan->status}\n";

// 2. Run Command
echo "Running command...\n";
Artisan::call('peminjaman:check-overdue');
echo Artisan::output();

// 3. Verify
$loan->refresh();
echo "New Status: {$loan->status}\n";

if ($loan->status === Peminjaman::STATUS_MUST_RETURN) {
    echo "SUCCESS: Status updated to must_return\n";
} else {
    echo "FAILED: Status is {$loan->status}\n";
}

// Check logs (optional, assume it works if status changed)
