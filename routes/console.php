<?php


use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

// Schedule automatic cleanup of soft-deleted records older than 1 week
Schedule::command('cleanup:soft-deletes')->daily()->at('02:00');

// Schedule overdue check hourly
Schedule::command('peminjaman:check-overdue')->hourly();
