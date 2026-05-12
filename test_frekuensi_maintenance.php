<?php

require __DIR__ . '/vendor/autoload.php';

$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

echo "=============================================\n";
echo "   TEST FREKUENSI_MAINTENANCE FIELD\n";
echo "=============================================\n\n";

echo "Sample data with frekuensi_maintenance:\n";
$samples = \App\Models\Sarpras::with('category')
    ->take(15)
    ->get(['id', 'nama', 'category_id', 'status', 'frekuensi_maintenance']);

foreach ($samples as $s) {
    printf(
        "[%-15s] %-35s | %s\n",
        $s->category->nama_kategori,
        substr($s->nama, 0, 35),
        $s->frekuensi_maintenance ?? 'null'
    );
}

echo "\n";
echo "Distribusi frekuensi maintenance:\n";
$frekuensiDist = DB::table('sarpras')
    ->selectRaw('frekuensi_maintenance, COUNT(*) as total')
    ->groupBy('frekuensi_maintenance')
    ->orderBy('total', 'desc')
    ->get();

foreach ($frekuensiDist as $freq) {
    $label = $freq->frekuensi_maintenance ?? 'NULL (tidak perlu maintenance)';
    printf("   %-30s: %3d items\n", $label, $freq->total);
}

echo "\n";
echo "=============================================\n";
