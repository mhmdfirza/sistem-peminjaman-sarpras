<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\Sarpras;
use App\Models\Category;
use App\Models\Lokasi;
use App\Models\Departemen;
use Illuminate\Support\Str;

try {
    $dept = Departemen::firstOrCreate(['nama_departemen' => 'IT Dept']);
    $cat = Category::firstOrCreate(['nama_kategori' => 'Test Cat']);
    $lokasi = Lokasi::firstOrCreate(
        ['nama_lokasi' => 'Gudang Utama'],
        ['departemen_id' => $dept->id]
    );

    echo "Attempting Sarpras Create...\n";

    $item = Sarpras::create([
        'kode' => 'TEST-' . Str::random(5),
        'nama' => 'Test Item Simple',
        'merk' => 'Brand Test',
        'category_id' => $cat->id,
        'lokasi_id' => $lokasi->id,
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

    echo "SUCCESS: Created ID {$item->id}\n";
} catch (\Exception $e) {
    echo "\nERROR: " . $e->getMessage() . "\n";
    // Also print previous exception
    if ($e->getPrevious()) {
        echo "PREVIOUS: " . $e->getPrevious()->getMessage() . "\n";
    }
}
