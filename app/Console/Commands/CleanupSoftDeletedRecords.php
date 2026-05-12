<?php


namespace App\Console\Commands;

use App\Models\Category;
use App\Models\Departemen;
use App\Models\Lokasi;
use App\Models\Sarpras;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Log;

class CleanupSoftDeletedRecords extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'cleanup:soft-deletes {--dry-run : Run without actually deleting}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Permanently delete soft-deleted records older than 1 week';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $isDryRun = $this->option('dry-run');
        $oneWeekAgo = now()->subWeek();

        $this->info('Cleaning up soft-deleted records older than ' . $oneWeekAgo->format('Y-m-d H:i:s'));

        if ($isDryRun) {
            $this->warn('DRY RUN MODE - No records will be actually deleted');
        }

        $totalDeleted = 0;

        // Clean up Categories
        $categoriesCount = Category::onlyTrashed()
            ->where('deleted_at', '<', $oneWeekAgo)
            ->count();

        if ($categoriesCount > 0) {
            if (!$isDryRun) {
                Category::onlyTrashed()
                    ->where('deleted_at', '<', $oneWeekAgo)
                    ->forceDelete();
            }
            $this->line("Categories: {$categoriesCount} records" . ($isDryRun ? ' (would be deleted)' : ' deleted'));
            $totalDeleted += $categoriesCount;
        }

        // Clean up Users
        $usersCount = User::onlyTrashed()
            ->where('deleted_at', '<', $oneWeekAgo)
            ->count();

        if ($usersCount > 0) {
            if (!$isDryRun) {
                User::onlyTrashed()
                    ->where('deleted_at', '<', $oneWeekAgo)
                    ->forceDelete();
            }
            $this->line("Users: {$usersCount} records" . ($isDryRun ? ' (would be deleted)' : ' deleted'));
            $totalDeleted += $usersCount;
        }

        // Clean up Lokasi
        $lokasiCount = Lokasi::onlyTrashed()
            ->where('deleted_at', '<', $oneWeekAgo)
            ->count();

        if ($lokasiCount > 0) {
            if (!$isDryRun) {
                Lokasi::onlyTrashed()
                    ->where('deleted_at', '<', $oneWeekAgo)
                    ->forceDelete();
            }
            $this->line("Lokasi: {$lokasiCount} records" . ($isDryRun ? ' (would be deleted)' : ' deleted'));
            $totalDeleted += $lokasiCount;
        }

        // Clean up Departemen
        $departemenCount = Departemen::onlyTrashed()
            ->where('deleted_at', '<', $oneWeekAgo)
            ->count();

        if ($departemenCount > 0) {
            if (!$isDryRun) {
                Departemen::onlyTrashed()
                    ->where('deleted_at', '<', $oneWeekAgo)
                    ->forceDelete();
            }
            $this->line("Departemen: {$departemenCount} records" . ($isDryRun ? ' (would be deleted)' : ' deleted'));
            $totalDeleted += $departemenCount;
        }

        // Clean up Sarpras
        $sarprasCount = Sarpras::onlyTrashed()
            ->where('deleted_at', '<', $oneWeekAgo)
            ->count();

        if ($sarprasCount > 0) {
            if (!$isDryRun) {
                Sarpras::onlyTrashed()
                    ->where('deleted_at', '<', $oneWeekAgo)
                    ->forceDelete();
            }
            $this->line("Sarpras: {$sarprasCount} records" . ($isDryRun ? ' (would be deleted)' : ' deleted'));
            $totalDeleted += $sarprasCount;
        }

        if ($totalDeleted === 0) {
            $this->info('No records found to clean up.');
        } else {
            $message = "Total: {$totalDeleted} records" . ($isDryRun ? ' (would be deleted)' : ' permanently deleted');
            $this->info($message);

            if (!$isDryRun) {
                Log::info('Soft delete cleanup completed', [
                    'total_deleted' => $totalDeleted,
                    'cutoff_date' => $oneWeekAgo->toDateTimeString(),
                ]);
            }
        }

        return Command::SUCCESS;
    }
}

