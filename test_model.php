<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);

echo "Attempting to load Peminjaman...\n";
try {
    $p = \App\Models\Peminjaman::with(['user', 'sarpras', 'lokasiAsal', 'petugas'])->first();
    if ($p) {
        echo "Found one: ID " . $p->id . "\n";
        echo "Status: " . $p->status . "\n";
    } else {
        echo "No records found.\n";
    }
} catch (\Throwable $e) {
    echo "ERROR: " . $e->getMessage() . "\n";
    echo "TRACE: " . $e->getTraceAsString() . "\n";
}
