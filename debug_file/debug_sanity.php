<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;
use App\Models\Sarpras;

echo "Selecting first item...\n";
$item = DB::table('sarpras')->first();
print_r($item);

echo "\nAttempting Insert with departemen_id...\n";
try {
    // Assuming location 1 and dept 1 exist
    DB::insert("INSERT INTO sarpras (kode, nama, category_id, lokasi_id, keterangan, kondisi_saat_ini, status, jumlah_stok, departemen_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)", [
        'TEST-' . uniqid(),
        'Test Dept ID',
        1,
        1,
        'asset',
        'Baik',
        'tersedia',
        1,
        1
    ]);
    echo "SUCCESS: Inserted with departemen_id.\n";
} catch (\Exception $e) {
    echo "FAILED Insert with departemen_id: " . $e->getMessage() . "\n";
}
