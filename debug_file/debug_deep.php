<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

echo "DB Connection: " . DB::connection()->getDatabaseName() . "\n";

$cols = DB::select("SELECT COLUMN_NAME, IS_NULLABLE, COLUMN_DEFAULT FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'sarpras' AND TABLE_SCHEMA = '" . DB::connection()->getDatabaseName() . "'");
print_r($cols);
