<?php
// Script to debug 500 error in report export with stack trace
define('LARAVEL_START', microtime(true));
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);

$user = \App\Models\User::where('role', 'admin')->first();
if (!$user) {
    die("No admin user found\n");
}
\Illuminate\Support\Facades\Auth::login($user);

$request = \Illuminate\Http\Request::create('/admin/laporan/export-pdf', 'GET', [
    'type' => 'peminjaman',
    'start_date' => '2020-01-01',
    'end_date' => '2030-12-31',
]);

try {
    $response = $kernel->handle($request);
    echo "Status Code: " . $response->getStatusCode() . "\n";
    if ($response->getStatusCode() !== 200) {
        echo "Content Preview: " . substr($response->getContent(), 0, 1000) . "\n";
    } else {
        echo "Success! Received 200.\n";
    }
} catch (\Throwable $e) {
    echo "Caught Exception: " . $e->getMessage() . "\n";
    echo "File: " . $e->getFile() . "\n";
    echo "Line: " . $e->getLine() . "\n";
    echo "Trace:\n" . $e->getTraceAsString() . "\n";
}
