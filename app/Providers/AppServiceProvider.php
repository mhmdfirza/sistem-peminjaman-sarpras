<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

use App\Services\ActivityLogService;
use Illuminate\Auth\Events\Login;
use Illuminate\Auth\Events\Logout;
use Illuminate\Support\Facades\Event;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Force HTTPS untuk semua URL yang di-generate Laravel saat production
        // Ini mencegah Mixed Content error di deployment HTTPS (Vercel, dll)
        if ($this->app->environment('production')) {
            URL::forceScheme('https');
        }

        $this->configureDefaults();

        Event::listen(Login::class, function ($event) {
            if ($event->user) {
                ActivityLogService::log(
                    $event->user->id,
                    'Login',
                    $event->user->name . ' (' . ($event->user->role ?? 'N/A') . ') logged in'
                );
            }
        });

        Event::listen(Logout::class, function ($event) {
            if ($event->user) {
                ActivityLogService::log(
                    $event->user->id,
                    'Logout',
                    $event->user->name . ' (' . ($event->user->role ?? 'N/A') . ') logged out'
                );
            }
        });

        \Illuminate\Database\Eloquent\Relations\Relation::morphMap([
            'sarpras' => \App\Models\Sarpras::class,
            'sarpras_unit' => \App\Models\SarprasUnit::class,
            'peminjaman' => \App\Models\Peminjaman::class,
            'pengembalian' => \App\Models\Pengembalian::class,
            'user' => \App\Models\User::class,
        ]);
    }

    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(
            fn(): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null
        );
    }
}
