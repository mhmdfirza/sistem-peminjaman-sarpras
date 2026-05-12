<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use Illuminate\Support\Facades\Schema;

echo "ActivityLog Columns:\n";
print_r(Schema::getColumnListing('activity_log')); //'activity_log' or 'activity_logs'? 
// Model usually 'activity_log'.

// Try activity_logs plural too just in case
print_r(Schema::getColumnListing('activity_logs'));
