<?php
echo "PHP Version: " . PHP_VERSION . "\n";
$extensions = ['gd', 'mbstring', 'xml', 'zip', 'bcmath', 'intl'];
foreach ($extensions as $ext) {
    echo "Extension $ext: " . (extension_loaded($ext) ? "LOADED" : "MISSING") . "\n";
}
try {
    require __DIR__ . '/vendor/autoload.php';
    $app = require_once __DIR__ . '/bootstrap/app.php';
    echo "Laravel Booted: YES\n";
    echo "DB Connection: " . (\Illuminate\Support\Facades\DB::connection()->getPdo() ? "OK" : "FAILED") . "\n";
} catch (\Throwable $e) {
    echo "ERROR during boot: " . $e->getMessage() . "\n";
}
