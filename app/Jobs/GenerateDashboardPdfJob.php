<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use App\Models\User;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Notification;
// use App\Notifications\ExportReadyNotification; // To be created

class GenerateDashboardPdfJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected $user;
    protected $filters;

    /**
     * Create a new job instance.
     */
    public function __construct(User $user, array $filters)
    {
        $this->user = $user;
        $this->filters = $filters;
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        // 1. Fetch Data (Reusing Controller Logic or Service)
        // ideally logic should be moved to a service, e.g., DashboardService
        // $data = DashboardService::getData($this->filters);

        // 2. Generate PDF using View
        // $pdf = Pdf::loadView('exports.executive-dashboard-pdf', ['data' => $data]);

        // 3. Save to Storage
        // $path = 'reports/dashboard_' . now()->timestamp . '.pdf';
        // \Storage::put($path, $pdf->output());

        // 4. Notify User
        // $this->user->notify(new ExportReadyNotification($path));
    }
}
