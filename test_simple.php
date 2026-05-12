<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Sarpras;
use Illuminate\Support\Facades\DB;

try {
    // Arbitrary IDs for existing foreign keys. 
    // Assumes location 1 and category 1 exist (from seeders/previous runs)
    // Or failure might be FK constraint, but let's see.

    // We can try to fetch first location and category to be safe
    $loc = \App\Models\Lokasi::first();
    $cat = \App\Models\Category::first();

    if (!$loc || !$cat) {
        die("Need location and category.\n");
    }

    $s = new Sarpras();
    echo "Sarpras Table: " . $s->getTable() . "\n";

    echo "Attempting Raw SQL Insert...\n";
    DB::insert("INSERT INTO sarpras (kode, nama, category_id, lokasi_id, keterangan, kondisi_saat_ini, status, jumlah_stok, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())", [
        'TEST-' . uniqid(),
        'Simple Test SQL',
        $cat->id,
        $loc->id,
        'asset',
        'Baik',
        'tersedia',
        1
    ]);
    echo "Raw SQL Success.\n";

    /*
    $item = Sarpras::create([
        'kode' => 'TEST-' . uniqid(),
        'nama' => 'Simple Test',
        'category_id' => $cat->id,
        'lokasi_id' => $loc->id,
        'keterangan' => 'asset',
        'kondisi_saat_ini' => 'Baik',
        'status' => 'tersedia',
        'jumlah_stok' => 1
    ]);
    echo "Success: " . $item->id . "\n";
    */
} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo $e->getTraceAsString();
}
