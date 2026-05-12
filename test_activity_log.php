<?php
use App\Models\ActivityLog;

// Test ActivityLog and relationship data for debugging
try {
    require 'vendor/autoload.php';
    $app = require 'bootstrap/app.php';

    // Get the first activity log with user relationship
    $log = ActivityLog::with('user')->first();

    if ($log) {
        echo "Activity Log ID: " . $log->id . "\n";
        echo "User ID: " . $log->user_id . "\n";
        echo "User Name: " . $log->user->name . "\n";
        echo "User Role: " . $log->user->role . "\n";
        echo "Aksi: " . $log->aksi . "\n";
        echo "Deskripsi: " . $log->deskripsi . "\n";
        echo "Timestamp: " . $log->timestamp . "\n";
        echo "\n✅ Relationship works!\n";
    } else {
        echo "No activity log found\n";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    echo $e->getTraceAsString();
}
?>
