<?php

require __DIR__ . '/vendor/autoload.php';

$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

try {
    echo "Testing SarprasFactory->ruangan()...\n";

    $category = \App\Models\Category::where('nama_kategori', 'Ruangan')->first();
    if (!$category) {
        echo "❌ Kategori Ruangan tidak ditemukan!\n";
        echo "Available categories:\n";
        foreach (\App\Models\Category::all() as $cat) {
            echo "  - {$cat->id}: {$cat->nama_kategori}\n";
        }
        exit(1);
    }

    echo "✅ Kategori Ruangan found: {$category->id}\n";

    $lokasi = \App\Models\Lokasi::first();
    if (!$lokasi) {
        echo "❌ Lokasi tidak ditemukan!\n";
        exit(1);
    }

    echo "✅ Lokasi found: {$lokasi->id} - {$lokasi->nama_lokasi}\n";

    echo "\nCreating sarpras ruangan...\n";
    $sarpras = \App\Models\Sarpras::factory()->ruangan()->make();

    echo "Generated attributes:\n";
    print_r($sarpras->toArray());

    echo "\nAttempting to save...\n";
    $sarpras->save();

    echo "✅ Success! Created sarpras ID: {$sarpras->id}\n";

} catch (\Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
    echo "\nFull trace:\n";
    echo $e->getTraceAsString() . "\n";

    if ($e->getPrevious()) {
        echo "\nPrevious exception:\n";
        echo $e->getPrevious()->getMessage() . "\n";
    }
}
