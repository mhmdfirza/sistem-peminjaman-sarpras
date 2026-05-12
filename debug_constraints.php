<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

echo "Checking constraints for 'sarpras' table...\n";
try {
    $rows = DB::select("SELECT CONSTRAINT_NAME, COLUMN_NAME, REFERENCED_TABLE_NAME FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'sarpras' AND REFERENCED_TABLE_NAME IS NOT NULL");
    if (empty($rows)) {
        echo "No foreign keys found.\n";
    }
    foreach ($rows as $row) {
        echo "Constraint: {$row->CONSTRAINT_NAME} | Column: {$row->COLUMN_NAME} | Ref: {$row->REFERENCED_TABLE_NAME}\n";
    }
} catch (\Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
