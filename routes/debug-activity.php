<?php
// routes/debug.php
// Debug activity log response

use App\Models\ActivityLog;
use Inertia\Inertia;

Route::get('/debug/activity-log-json', function () {
    $logs = ActivityLog::with('user')->latest('timestamp')->paginate(20);

    return response()->json([
        'logs_data' => $logs,
        'logs_count' => $logs->count(),
        'logs_total' => $logs->total(),
        'first_log' => $logs->first() ?  $logs->first()->toArray() : null,
    ]);
});
?>
