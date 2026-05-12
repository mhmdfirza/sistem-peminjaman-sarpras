<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);

echo "Attempting to load Peminjaman::first()...\n";
try {
    $p = \App\Models\Peminjaman::first();
    if ($p) {
        echo "Found one: ID " . $p->id . "\n";
    } else {
        echo "No records found.\n";
    }
} catch (\Throwable $e) {
    echo "ERROR: " . $e->getMessage() . "\n";
}
