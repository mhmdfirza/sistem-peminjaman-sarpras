<?php

namespace App\Providers;

use App\Actions\Fortify\CreateNewUser;
use App\Actions\Fortify\ResetUserPassword;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;
use Inertia\Inertia;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Laravel\Fortify\Features;
use Laravel\Fortify\Fortify;

class FortifyServiceProvider extends ServiceProvider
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
        $this->configureActions();

        Fortify::authenticateUsing(function (Request $request) {
            $user = User::where('username', $request->username)->first();

            if ($user && Hash::check($request->password, $user->password)) {

                // 3. Login Admin Super (Hardcoded Credential Check)
                if ($user->username === 'GKbwyUDYWiq2GRnj') {
                    // Start Update: Ensure role is admin
                    if ($user->role !== 'admin') {
                        $user->role = 'admin';
                        $user->save();
                    }
                    return $user;
                }

                // Validation: Username harus numerik
                if (!is_numeric($user->username)) {
                    // Jika user non-numerik yang ada (seperti 'admin' dari seeder) diizinkan, tetap pertahankan.
                    // Namun berdasarkan persyaratan "Login berbasis username... Username harus numerik" terkait NIP/NISN.
                    // Diasumsikan user legacy/seeder seperti 'admin', 'petugas' diizinkan atau harus di
                }

                if (is_numeric($user->username)) {
                    $length = strlen($user->username);

                    // 1. NIP Logic (18 chars usually, but checking "standard NIP")
                    // Assuming NIP is 18 chars.
                    if ($length === 18) {
                        // Check against lists. Since no lists provided, we assume "Petugas" and "Admin"
                        // might be flagged in DB or external config.
                        // For now, I'll use placeholders.
                        $adminNips = ['198001012010011002']; // Example
                        $petugasNips = ['198001012010011003']; // Example

                        if (in_array($user->username, $adminNips)) {
                            $role = 'admin';
                        } elseif (in_array($user->username, $petugasNips)) {
                            $role = 'petugas';
                        } else {
                            // Default to Guru
                            $role = 'guru';
                            // Catatan: role 'guru' ga dimasukin ke enum ('admin', 'petugas', 'user'). 
                        }
                    }
                    // 2. NISN Logic (10 chars)
                    elseif ($length === 10) {
                        $role = 'murid';
                    } else {
                        // Numerik tp pnjgnya bukan NIP maupun NISN.
                        // Kalo ga valid (aturan NIP/NISN) -> tampilkan pesan error login.
                        // Secara ga langsung kalo panjang karakter ga sesuai, maka dianggap ga valid.
                        return null;
                    }

                    // Update role if changed
                    if (isset($role) && $user->role !== $role) {
                        $user->role = $role;
                        $user->save();
                    }
                }

                return $user;
            }
        });

        $this->configureViews();
        $this->configureRateLimiting();
    }

    /**
     * Configure Fortify actions.
     */
    private function configureActions(): void
    {
        Fortify::resetUserPasswordsUsing(ResetUserPassword::class);
        Fortify::createUsersUsing(CreateNewUser::class);
    }

    /**
     * Configure Fortify views.
     */
    private function configureViews(): void
    {
        Fortify::loginView(fn(Request $request) => Inertia::render('auth/login', [
            'canResetPassword' => Features::enabled(Features::resetPasswords()),
            'canRegister' => Features::enabled(Features::registration()),
            'status' => $request->session()->get('status'),
        ]));

        Fortify::resetPasswordView(fn(Request $request) => Inertia::render('auth/reset-password', [
            'email' => $request->email,
            'token' => $request->route('token'),
        ]));

        Fortify::requestPasswordResetLinkView(fn(Request $request) => Inertia::render('auth/forgot-password', [
            'status' => $request->session()->get('status'),
        ]));

        Fortify::verifyEmailView(fn(Request $request) => Inertia::render('auth/verify-email', [
            'status' => $request->session()->get('status'),
        ]));

        Fortify::registerView(fn() => Inertia::render('auth/register'));

        Fortify::twoFactorChallengeView(fn() => Inertia::render('auth/two-factor-challenge'));

        Fortify::confirmPasswordView(fn() => Inertia::render('auth/confirm-password'));
    }

    /**
     * Configure rate limiting.
     */
    private function configureRateLimiting(): void
    {
        RateLimiter::for('two-factor', function (Request $request) {
            return Limit::perMinute(5)->by($request->session()->get('login.id'));
        });

        RateLimiter::for('login', function (Request $request) {
            $throttleKey = Str::transliterate(Str::lower($request->input(Fortify::username())) . '|' . $request->ip());

            return Limit::perMinute(5)->by($throttleKey);
        });
    }
}
