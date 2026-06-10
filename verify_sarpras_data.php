<?php

require __DIR__ . '/vendor/autoload.php';

$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;
use App\Models\Sarpras;
use App\Models\Category;

echo "===========================================\n";
echo "    VERIFIKASI DATA DUMMY SARPRAS\n";
echo "===========================================\n\n";

// RULE 1: Barang rusak berat TIDAK BOLEH berstatus tersedia atau dipinjam
echo "1. Cek barang rusak berat yang statusnya tersedia/dipinjam (HARUS 0):\n";
$count = DB::table('sarpras')
    ->where('kondisi_saat_ini', 'rusak berat')
    ->whereIn('status', ['tersedia', 'dipinjam'])
    ->count();
echo "   Result: {$count} items\n";
if ($count > 0) {
    echo "   ❌ FAILED - Ada barang rusak berat yang tersedia/dipinjam!\n";
} else {
    echo "   ✅ PASSED\n";
}
echo "\n";

// RULE 2: Item dipinjam harus kondisi baik atau rusak ringan
echo "2. Cek item dipinjam dengan kondisi rusak berat (HARUS 0):\n";
$count = DB::table('sarpras')
    ->where('status', 'dipinjam')
    ->where('kondisi_saat_ini', 'rusak berat')
    ->count();
echo "   Result: {$count} items\n";
if ($count > 0) {
    echo "   ❌ FAILED\n";
} else {
    echo "   ✅ PASSED\n";
}
echo "\n";

// RULE 3: Item maintenance harus punya tanggal_maintenance
echo "3. Cek item maintenance HARUS punya tanggal_maintenance:\n";
$count = DB::table('sarpras')
    ->where('status', 'maintenance')
    ->whereNull('tanggal_maintenance')
    ->count();
echo "   Items maintenance tanpa tanggal: {$count}\n";
if ($count > 0) {
    echo "   ❌ FAILED\n";
} else {
    echo "   ✅ PASSED\n";
}
echo "\n";

// RULE 4: Item kategori Ruangan harus asset
echo "4. Cek item Ruangan harus keterangan = asset:\n";
$ruanganCategory = Category::where('nama_kategori', 'Ruangan')->first();
if ($ruanganCategory) {
    $count = DB::table('sarpras')
        ->where('category_id', $ruanganCategory->id)
        ->where('keterangan', 'consumable')
        ->count();
    echo "   Ruangan dengan keterangan consumable: {$count}\n";
    if ($count > 0) {
        echo "   ❌ FAILED\n";
    } else {
        echo "   ✅ PASSED\n";
    }
}
echo "\n";

// Sample data by kategori
echo "5. Sample data by kategori (verifikasi nama sesuai kategori):\n";
$samples = Sarpras::with('category')
    ->take(15)
    ->get(['id', 'nama', 'category_id', 'keterangan', 'kondisi_saat_ini', 'status', 'jumlah_stok']);

foreach ($samples as $s) {
    printf(
        "   [%-15s] %-30s | Stok: %3d | %s | %s\n",
        $s->category->nama_kategori,
        substr($s->nama, 0, 30),
        $s->jumlah_stok,
        str_pad($s->status, 11),
        $s->kondisi_saat_ini
    );
}

echo "\n";
echo "6. Cek distribusi kategori:\n";
$categoryDist = DB::table('sarpras')
    ->join('categories', 'sarpras.category_id', '=', 'categories.id')
    ->select('categories.nama_kategori', DB::raw('COUNT(*) as total'))
    ->groupBy('categories.nama_kategori')
    ->orderBy('total', 'desc')
    ->get();

foreach ($categoryDist as $cat) {
    printf("   %-20s: %3d items\n", $cat->nama_kategori, $cat->total);
}

echo "\n";
echo "7. Cek item consumable tidak punya parent_id:\n";
$count = DB::table('sarpras')
    ->where('keterangan', 'consumable')
    ->whereNotNull('parent_id')
    ->count();
echo "   Consumable dengan parent_id: {$count}\n";
if ($count > 0) {
    echo "   ❌ FAILED - Consumable tidak boleh punya parent_id!\n";
} else {
    echo "   ✅ PASSED\n";
}

echo "\n";
echo "===========================================\n";
echo "        VERIFIKASI SELESAI\n";
echo "===========================================\n";
