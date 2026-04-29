<?php

require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\User;
use App\Models\Departemen;
use App\Models\Lokasi;
use App\Models\Category;
use App\Models\Sarpras;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

echo "Starting Verification...\n";

// 1. Setup Data
echo "Creating Dept...\n";
$dept = Departemen::firstOrCreate(['nama_departemen' => 'TI', 'deskripsi' => 'Teknologi Informasi']);

echo "Creating Location...\n";
$loc = Lokasi::create([
    'nama_lokasi' => 'Gedung A',
    'departemen_id' => $dept->id
]);
echo "[OK] Created Dept & Location: {$loc->nama_lokasi}\n";

echo "Fetching Room Category...\n";
$catRoom = Category::where('nama_kategori', 'Ruangan')->firstOrFail();
echo "Room Category ID: {$catRoom->id}\n";

echo "Fetching Item Category...\n";
$catItem = Category::where('nama_kategori', 'Elektronik')->first();
if (!$catItem) {
    echo "Creating Item Category...\n";
    $catItem = Category::create(['nama_kategori' => 'Elektronik', 'deskripsi' => 'Test']);
}
echo "Item Category ID: {$catItem->id}\n";

// 2. Create Room (Item)
echo "Creating Room (Sarpras item)...\n";
try {
    $room = Sarpras::create([
        'kode' => 'R-001-' . uniqid(),
        'nama' => 'Lab Komputer 1',
        'category_id' => $catRoom->id,
        'lokasi_id' => $loc->id,
        'keterangan' => 'asset',
        'kondisi_saat_ini' => 'Baik',
        'status' => 'tersedia',
        'jumlah_stok' => 1
    ]);
    echo "[OK] Created Room: {$room->nama} (ID: {$room->id})\n";
} catch (\Exception $e) {
    echo "ERROR Creating Room: " . $e->getMessage() . "\n";
    echo $e->getTraceAsString();
    exit(1);
}

// 3. Create Item inside Room
echo "Creating Item inside Room...\n";
try {
    $item = Sarpras::create([
        'kode' => 'I-001-' . uniqid(),
        'nama' => 'PC-01',
        'category_id' => $catItem->id,
        'lokasi_id' => $loc->id,
        'keterangan' => 'asset',
        'kondisi_saat_ini' => 'Baik',
        'status' => 'tersedia',
        'jumlah_stok' => 1,
        'parent_id' => $room->id
    ]);
    echo "[OK] Created Item in Room: {$item->nama} (Parent ID: {$item->parent_id})\n";
} catch (\Exception $e) {
    echo "ERROR Creating Item: " . $e->getMessage() . "\n";
    exit(1);
}

// 4. Verify Recursive Relationship
$item->refresh();
if ($item->parent_id == $room->id) {
    echo "[PASS] Item parent_id matches Room ID.\n";
} else {
    echo "[FAIL] Item parent_id mismatch!\n";
}

$room->refresh();
if ($room->children->contains($item->id)) {
    echo "[PASS] Room children contains Item.\n";
} else {
    echo "[FAIL] Room does not contain Item!\n";
}

// 5. Test Move (Simulate Update)
echo "Testing Move...\n";
$room2 = Sarpras::create([
    'kode' => 'R-002-' . uniqid(),
    'nama' => 'Lab Komputer 2',
    'category_id' => $catRoom->id,
    'lokasi_id' => $loc->id,
    'keterangan' => 'asset',
    'kondisi_saat_ini' => 'Baik',
    'status' => 'tersedia',
    'jumlah_stok' => 1
]);

$item->update(['parent_id' => $room2->id]);
$item->refresh();
if ($item->parent_id == $room2->id) {
    echo "[PASS] Item moved to new Room.\n";
} else {
    echo "[FAIL] Move failed!\n";
}

// Cleanup
$item->forceDelete();
$room->forceDelete();
$room2->forceDelete();
$loc->delete();

echo "Verification Complete.\n";
