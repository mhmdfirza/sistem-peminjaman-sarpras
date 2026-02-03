<?php

use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

// Debug route - remove in production
Route::get('/debug-csrf', function (Illuminate\Http\Request $request) {
    return response()->json([
        'csrf_token' => csrf_token(),
        'session_id' => session()->getId(),
        'session_driver' => config('session.driver'),
        'session_domain' => config('session.domain'),
        'cookies' => $request->cookies->all(),
        'app_url' => config('app.url'),
    ]);
});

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
        Route::resource('categories', \App\Http\Controllers\Admin\CategoryController::class);
        Route::resource('sarpras', \App\Http\Controllers\Admin\SarprasController::class);
        Route::resource('locations', \App\Http\Controllers\Admin\LocationController::class);

        // Sarpras Items
        Route::get('sarpras/{sarpras}/items', [\App\Http\Controllers\Admin\SarprasController::class, 'getItems'])->name('sarpras.items.index');
        Route::post('sarpras/{sarpras}/items', [\App\Http\Controllers\Admin\SarprasController::class, 'storeItem'])->name('sarpras.items.store');
        Route::post('sarpras/items/{item}', [\App\Http\Controllers\Admin\SarprasController::class, 'updateItem'])->name('sarpras.items.update');
        Route::delete('sarpras/items/{item}', [\App\Http\Controllers\Admin\SarprasController::class, 'destroyItem'])->name('sarpras.items.destroy');
        Route::post('sarpras/items/{item}/restore', [\App\Http\Controllers\Admin\SarprasController::class, 'restoreItem'])->name('sarpras.items.restore');

        // Laporan (Reports) - Admin only
        Route::prefix('laporan')->group(function () {
            Route::get('peminjaman', [\App\Http\Controllers\Admin\LaporanController::class, 'peminjaman'])->name('laporan.peminjaman');
            Route::get('pengembalian', [\App\Http\Controllers\Admin\LaporanController::class, 'pengembalian'])->name('laporan.pengembalian');
            Route::get('kondisi-barang', [\App\Http\Controllers\Admin\LaporanController::class, 'kondisiBarang'])->name('laporan.kondisi-barang');
            Route::get('pengaduan', [\App\Http\Controllers\Admin\LaporanController::class, 'pengaduan'])->name('laporan.pengaduan');
            Route::get('asset-health', [\App\Http\Controllers\Admin\LaporanController::class, 'assetHealth'])->name('laporan.asset-health');
            Route::get('{type}/export-pdf', [\App\Http\Controllers\Admin\LaporanController::class, 'exportPDF'])->name('laporan.export-pdf');
        });

        // Activity Log - Admin only
        Route::resource('activity-log', \App\Http\Controllers\Admin\ActivityLogController::class)->only(['index', 'show']);
    });

    // Admin & Petugas Routes
    Route::middleware(['role:admin,petugas'])->group(function () {
        // Peminjaman Management
        Route::get('peminjaman', [\App\Http\Controllers\Admin\PeminjamanController::class, 'index'])->name('peminjaman.index');
        Route::get('peminjaman/{id}', [\App\Http\Controllers\Admin\PeminjamanController::class, 'show'])->name('peminjaman.show');
        Route::post('peminjaman/{id}/approve', [\App\Http\Controllers\Admin\PeminjamanController::class, 'approve'])->name('peminjaman.approve');
        Route::post('peminjaman/{id}/reject', [\App\Http\Controllers\Admin\PeminjamanController::class, 'reject'])->name('peminjaman.reject');
        Route::put('peminjaman/{id}/status', [\App\Http\Controllers\Admin\PeminjamanController::class, 'updateStatus'])->name('peminjaman.update-status');
        Route::get('peminjaman/{id}/qr', [\App\Http\Controllers\Admin\PeminjamanController::class, 'generateQR'])->name('peminjaman.qr');
        Route::post('peminjaman/check-availability', [\App\Http\Controllers\Admin\PeminjamanController::class, 'checkAvailability'])->name('peminjaman.check-availability');

        // Pengembalian (Returns)
        Route::resource('pengembalian', \App\Http\Controllers\Admin\PengembalianController::class);
        Route::post('pengembalian/scan-qr', [\App\Http\Controllers\Admin\PengembalianController::class, 'scanQR'])->name('pengembalian.scan-qr');

        // Pengaduan Management (Admin/Petugas side)
        Route::get('pengaduan-manage', [\App\Http\Controllers\Admin\PengaduanController::class, 'index'])->name('pengaduan.manage');
        Route::get('pengaduan-manage/{id}', [\App\Http\Controllers\Admin\PengaduanController::class, 'show'])->name('pengaduan.manage.show');
        Route::put('pengaduan/{id}/status', [\App\Http\Controllers\Admin\PengaduanController::class, 'updateStatus'])->name('pengaduan.update-status');
        Route::post('pengaduan/{id}/notes', [\App\Http\Controllers\Admin\PengaduanController::class, 'addNote'])->name('pengaduan.add-note');
    });

    // All authenticated users (Pengaduan for User)
    Route::get('my-complaints', [\App\Http\Controllers\Admin\PengaduanController::class, 'myComplaints'])->name('my-complaints');
    Route::post('complaints', [\App\Http\Controllers\Admin\PengaduanController::class, 'store'])->name('complaints.store');
    Route::get('my-complaints/{id}', [\App\Http\Controllers\Admin\PengaduanController::class, 'showMine'])->name('my-complaints.show');
});

require __DIR__ . '/settings.php';