<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

$triggers = DB::select('SHOW TRIGGERS LIKE "sarpras"');
print_r($triggers);

$triggers2 = DB::select('SHOW TRIGGERS LIKE "lokasi"');
print_r($triggers2);
