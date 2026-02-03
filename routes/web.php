<?php

use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    sleep(1); // Simulate delay for demonstration
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        $role = Auth::user()->role;
        \Illuminate\Support\Facades\Log::info('Dashboard Access: User ID ' . Auth::id() . ' with Role: ' . $role);


        switch ($role) {
            case 'admin':
                return Inertia::render('dashboards/AdminDashboard');
            case 'petugas':
                return Inertia::render('dashboards/PetugasDashboard');
            case 'user':
                return Inertia::render('dashboards/UserDashboard');
            default:
                return Inertia::render('dashboards/Welcome');
        }
    })->name('dashboard');

    // Admin Routes
    Route::middleware(['role:admin'])->group(function () {
        Route::resource('users', \App\Http\Controllers\Admin\UserController::class);
        Route::put('users/{user}/reset-password', [\App\Http\Controllers\Admin\UserController::class, 'resetPassword'])->name('users.reset-password');

        // Sarpras Management
        Route::resource('sarpras', \App\Http\Controllers\Admin\SarprasController::class);

        // Sarpras Items
        Route::get('sarpras/{sarpras}/items', [\App\Http\Controllers\Admin\SarprasController::class, 'getItems'])->name('sarpras.items.index');
        Route::post('sarpras/{sarpras}/items', [\App\Http\Controllers\Admin\SarprasController::class, 'storeItem'])->name('sarpras.items.store');
        Route::post('sarpras/items/{item}', [\App\Http\Controllers\Admin\SarprasController::class, 'updateItem'])->name('sarpras.items.update');
        Route::delete('sarpras/items/{item}', [\App\Http\Controllers\Admin\SarprasController::class, 'destroyItem'])->name('sarpras.items.destroy');
        Route::post('sarpras/items/{item}/restore', [\App\Http\Controllers\Admin\SarprasController::class, 'restoreItem'])->name('sarpras.items.restore');
    });
});

require __DIR__ . '/settings.php';