<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ActivityLogController extends Controller
{
    /**
     * Display a listing of activity logs (Admin only)
     */
    public function index(Request $request)
    {
        // Debug: Log that we reached this method
        Log::info('ActivityLogController@index called');

        $query = ActivityLog::with('user');

        // Filter by user
        if ($request->filled('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        // Filter by action type
        if ($request->filled('aksi')) {
            $query->where('aksi', 'like', '%' . $request->aksi . '%');
        }

        // Filter by date range
        if ($request->filled('start_date')) {
            $query->whereDate('timestamp', '>=', $request->start_date);
        }
        if ($request->filled('end_date')) {
            $query->whereDate('timestamp', '<=', $request->end_date);
        }

        // Search
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('aksi', 'like', "%{$search}%")
                    ->orWhere('deskripsi', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($q) use ($search) {
                        $q->where('name', 'like', "%{$search}%");
                    });
            });
        }

        $logs = $query->latest('timestamp')->paginate(20);

        // Debug logging
        \Log::info('Activity Log Query Result', [
            'logs_count' => $logs->count(),
            'logs_total' => $logs->total(),
            'logs_current_page' => $logs->currentPage(),
            'logs_last_page' => $logs->lastPage(),
            'first_log' => $logs->first() ? [
                'id' => $logs->first()->id,
                'user_id' => $logs->first()->user_id,
                'aksi' => $logs->first()->aksi,
                'user_name' => $logs->first()->user?->name,
            ] : null,
        ]);

        return Inertia::render('admin/activity-log/index', [
            'logs' => $logs,
            'filters' => $request->only(['user_id', 'aksi', 'start_date', 'end_date', 'search']),
        ]);
    }

    /**
     * Display the specified activity log
     */
    public function show($id)
    {
        $log = ActivityLog::with('user')->findOrFail($id);

        return Inertia::render('admin/activity-log/show', [
            'log' => $log,
        ]);
    }
}
