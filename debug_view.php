<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\DB;

$views = DB::select("SHOW FULL TABLES WHERE Table_Type = 'VIEW'");
print_r($views);

$desc = DB::select("DESCRIBE sarpras");
print_r($desc);
