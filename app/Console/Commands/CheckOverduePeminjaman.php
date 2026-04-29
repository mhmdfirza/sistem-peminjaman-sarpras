<?php

namespace App\Console\Commands;

use App\Models\Peminjaman;
use App\Services\ActivityLogService;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;

class CheckOverduePeminjaman extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'peminjaman:check-overdue';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Check for overdue loans and update their status to must_return';

    /**
     * Execute the console command.
     * 
     * This background job should be scheduled to run daily (e.g., via cron).
     * It scans the database for active loans where the planned return date
     * has passed, and automatically transitions their status so the UI
     * can flag them to users and admins as overdue.
     */
    public function handle()
    {
        $this->info('Checking for overdue loans...');

        $overdueLoans = Peminjaman::where('status', Peminjaman::STATUS_ON_LOAN)
            ->where('tgl_kembali_rencana', '<', now())
            ->get();

        $count = 0;

        foreach ($overdueLoans as $loan) {
            $loan->update([
                'status' => Peminjaman::STATUS_MUST_RETURN, // Triggers 'Terlambat' / 'Overdue' UI states
            ]);

            // Audit Log: Record system-initiated state changes.
            // Using null as the user ID signifies a system background action.
            ActivityLogService::log(null, 'Loan marked as overdue', 'System auto-update. ID: ' . $loan->id);
            Log::info("Loan {$loan->kode_peminjaman} marked as overdue (must_return).");

            $count++;
        }

        $this->info("Processed {$count} overdue loans.");
    }
}
