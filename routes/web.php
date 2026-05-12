<?php

use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

// CSRF token refresh endpoint - keep for potential session issues but ensure it's protected
Route::get('/csrf-token', function () {
    return response()->json([
        'csrf_token' => csrf_token(),
        'session_id' => session()->getId(),
    ]);
})->middleware('web');

// Override Fortify logout route with custom controller
// This ensures X-Inertia-Location header triggers full page reload
Route::post('/logout', [App\Http\Controllers\Auth\LogoutController::class, 'destroy'])
    ->middleware('web')
    ->name('logout');

Route::get('/', function () {
    sleep(1); // Simulate delay for demonstration
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [\App\Http\Controllers\DashboardController::class, 'index'])->name('dashboard');

    // Admin Routes
    Route::middleware(['role:admin'])->prefix('admin')->group(function () {
        // Password confirmed routes
        Route::middleware(['confirmed'])->group(function () {
            Route::get('users/all-ids', [\App\Http\Controllers\Admin\UserController::class, 'getAllIds'])->name('users.all-ids');
            Route::post('users/import', [\App\Http\Controllers\Admin\UserController::class, 'import'])->name('users.import');
            Route::post('users/{user}/promote', [\App\Http\Controllers\Admin\UserController::class, 'promote'])->name('users.promote');
            Route::resource('users', \App\Http\Controllers\Admin\UserController::class);
            Route::put('users/{user}/reset-password', [\App\Http\Controllers\Admin\UserController::class, 'resetPassword'])->name('users.reset-password');
            Route::post('users/batch-reset-password', [\App\Http\Controllers\Admin\UserController::class, 'batchResetPassword'])->name('users.batch-reset-password');
            Route::post('users/{user}/restore', [\App\Http\Controllers\Admin\UserController::class, 'restore'])->name('users.restore');
            Route::delete('users/{user}/force', [\App\Http\Controllers\Admin\UserController::class, 'forceDestroy'])->name('users.force-destroy');

            // Sarpras Management (Departments/Categories/Locations stay Admin only)
            Route::resource('departments', \App\Http\Controllers\Admin\DepartemenController::class);
            Route::post('departments/{department}/restore', [\App\Http\Controllers\Admin\DepartemenController::class, 'restore'])->name('departments.restore');
            Route::delete('departments/{department}/force', [\App\Http\Controllers\Admin\DepartemenController::class, 'forceDestroy'])->name('departments.force-destroy');
            Route::resource('categories', \App\Http\Controllers\Admin\CategoryController::class);
            Route::post('categories/{category}/restore', [\App\Http\Controllers\Admin\CategoryController::class, 'restore'])->name('categories.restore');
            Route::delete('categories/{category}/force', [\App\Http\Controllers\Admin\CategoryController::class, 'forceDestroy'])->name('categories.force-destroy');
            Route::post('locations/move-items', [\App\Http\Controllers\Admin\LocationController::class, 'moveItems'])->name('locations.move-items');
            Route::resource('locations', \App\Http\Controllers\Admin\LocationController::class);
            Route::post('locations/{location}/restore', [\App\Http\Controllers\Admin\LocationController::class, 'restore'])->name('locations.restore');
            Route::delete('locations/{location}/force', [\App\Http\Controllers\Admin\LocationController::class, 'forceDestroy'])->name('locations.force-destroy');
        });

        // Executive Dashboard - Admin only
        Route::get('executive-dashboard', [\App\Http\Controllers\Admin\ExecDashboardController::class, 'index'])->name('executive-dashboard');
        Route::get('api/executive-dashboard/data', [\App\Http\Controllers\Admin\ExecDashboardController::class, 'getData'])->name('api.executive-dashboard.data');
        Route::get('api/executive-dashboard/export-pdf', [\App\Http\Controllers\Admin\ExecDashboardController::class, 'exportPdf'])->name('api.executive-dashboard.export-pdf');
        Route::get('api/executive-dashboard/export-excel', [\App\Http\Controllers\Admin\ExecDashboardController::class, 'exportExcel'])->name('api.executive-dashboard.export-excel');

        // Laporan (Reports) - Admin only
        Route::prefix('laporan')->group(function () {
            Route::get('peminjaman', [\App\Http\Controllers\Admin\LaporanController::class, 'peminjaman'])->name('laporan.peminjaman');
            Route::get('pengembalian', [\App\Http\Controllers\Admin\LaporanController::class, 'pengembalian'])->name('laporan.pengembalian');
            Route::get('kondisi-barang', [\App\Http\Controllers\Admin\LaporanController::class, 'kondisiBarang'])->name('laporan.kondisi-barang');
            Route::get('pengaduan', [\App\Http\Controllers\Admin\LaporanController::class, 'pengaduan'])->name('laporan.pengaduan');
            Route::get('asset-health', [\App\Http\Controllers\Admin\LaporanController::class, 'assetHealth'])->name('laporan.asset-health');
            Route::get('{type}/export-pdf', [\App\Http\Controllers\Admin\LaporanController::class, 'exportPDF'])->name('laporan.export-pdf');
            Route::get('{type}/export-excel', [\App\Http\Controllers\Admin\LaporanController::class, 'exportExcel'])->name('laporan.export-excel');
        });

        // Activity Log - Admin only
        Route::resource('activity-log', \App\Http\Controllers\Admin\ActivityLogController::class)->only(['index', 'show']);

        // Dashboard API
        Route::get('/api/admin/dashboard/statistik', [\App\Http\Controllers\DashboardController::class, 'getStats'])->name('api.admin.dashboard.stats');

        // Trash Management
        Route::get('trash', [\App\Http\Controllers\Admin\TrashController::class, 'index'])->name('trash.index');
        Route::post('trash/{type}/{id}/restore', [\App\Http\Controllers\Admin\TrashController::class, 'restore'])->name('trash.restore');
        Route::delete('trash/{type}/{id}/force', [\App\Http\Controllers\Admin\TrashController::class, 'forceDelete'])->name('trash.force-delete');
    });

    // Routes accessible by Admin, Petugas, AND User (including Murid/Guru)
    Route::middleware(['role:admin,petugas,user,murid,guru'])->group(function () {
        // Peminjaman Management
        Route::get('peminjaman/create', [\App\Http\Controllers\Admin\PeminjamanController::class, 'create'])->name('peminjaman.create');
        Route::post('peminjaman', [\App\Http\Controllers\Admin\PeminjamanController::class, 'store'])->name('peminjaman.store');
        Route::get('peminjaman', [\App\Http\Controllers\Admin\PeminjamanController::class, 'index'])->name('peminjaman.index');
        Route::get('peminjaman/{id}', [\App\Http\Controllers\Admin\PeminjamanController::class, 'show'])->name('peminjaman.show');
        Route::post('peminjaman/{id}/extend', [\App\Http\Controllers\Admin\PeminjamanController::class, 'requestExtension'])->name('peminjaman.extend');
        Route::post('peminjaman/{id}/check-availability-dates', [\App\Http\Controllers\Admin\PeminjamanController::class, 'getUnavailableDates'])->name('peminjaman.check-availability-dates');
        Route::get('peminjaman/{id}/qr', [\App\Http\Controllers\Admin\PeminjamanController::class, 'generateQR'])->name('peminjaman.qr');
        Route::post('peminjaman/check-availability', [\App\Http\Controllers\Admin\PeminjamanController::class, 'checkAvailability'])->name('peminjaman.check-availability');
    });

    // Pengaduan Routes (Accessible by all authenticated users)
    Route::resource('pengaduan', \App\Http\Controllers\PengaduanController::class);
    Route::post('pengaduan/{pengaduan}/komentar', [\App\Http\Controllers\PengaduanKomentarController::class, 'store'])->name('pengaduan.komentar.store');

    // Admin & Petugas Only Routes
    Route::middleware(['role:admin,petugas'])->group(function () {
        Route::post('peminjaman/{id}/approve', [\App\Http\Controllers\Admin\PeminjamanController::class, 'approve'])->name('peminjaman.approve');
        Route::post('peminjaman/{id}/reject', [\App\Http\Controllers\Admin\PeminjamanController::class, 'reject'])->name('peminjaman.reject');
        Route::post('peminjaman/{id}/approve-extension', [\App\Http\Controllers\Admin\PeminjamanController::class, 'approveExtension'])->name('peminjaman.approve-extension');
        Route::post('peminjaman/{id}/reject-extension', [\App\Http\Controllers\Admin\PeminjamanController::class, 'rejectExtension'])->name('peminjaman.reject-extension');

        // Pickup Workflow
        Route::get('peminjaman/{id}/scan-pickup', [\App\Http\Controllers\Admin\PeminjamanController::class, 'scanPickup'])->name('peminjaman.scan-pickup');
        Route::post('peminjaman/{id}/submit-pickup', [\App\Http\Controllers\Admin\PeminjamanController::class, 'submitPickupForm'])->name('peminjaman.submit-pickup');
        Route::post('peminjaman/{id}/generate-return-qr', [\App\Http\Controllers\Admin\PeminjamanController::class, 'generateReturnQr'])->name('peminjaman.generate-return-qr');

        Route::put('peminjaman/{id}/status', [\App\Http\Controllers\Admin\PeminjamanController::class, 'updateStatus'])->name('peminjaman.update-status');

        // Pengembalian (Returns)
        Route::resource('pengembalian', \App\Http\Controllers\Admin\PengembalianController::class);
        Route::get('pengembalian/checklist/{code}', [\App\Http\Controllers\Admin\PengembalianController::class, 'returnChecklist'])->name('pengembalian.checklist');
        Route::post('pengembalian/scan-qr', [\App\Http\Controllers\Admin\PengembalianController::class, 'scanQR'])->name('pengembalian.scan-qr');

        // Pengaduan Management (Admin/Petugas side)
        // Route::get('pengaduan-manage', [\App\Http\Controllers\Admin\PengaduanController::class, 'index'])->name('pengaduan.manage');
        // Route::get('pengaduan-manage/{id}', [\App\Http\Controllers\Admin\PengaduanController::class, 'show'])->name('pengaduan.manage.show');
        // Route::put('pengaduan/{id}/status', [\App\Http\Controllers\Admin\PengaduanController::class, 'updateStatus'])->name('pengaduan.update-status');
        // Route::post('pengaduan/{id}/notes', [\App\Http\Controllers\Admin\PengaduanController::class, 'addNote'])->name('pengaduan.add-note');



        // Sarpras Management (Shared)
        // Bulk operations routes must come AFTER resource routes to avoid conflicts
        Route::resource('sarpras', \App\Http\Controllers\Admin\SarprasController::class)
            ->parameters(['sarpras' => 'sarpras'])
            ->middleware('confirmed');
        Route::get('sarpras/all-ids', [\App\Http\Controllers\Admin\SarprasController::class, 'allIds'])->name('sarpras.all-ids');
        Route::post('sarpras/bulk-delete', [\App\Http\Controllers\Admin\SarprasController::class, 'bulkDelete'])->name('sarpras.bulk-delete')->middleware('confirmed');
        Route::post('sarpras/bulk-update-status', [\App\Http\Controllers\Admin\SarprasController::class, 'bulkUpdateStatus'])->name('sarpras.bulk-update-status')->middleware('confirmed');
        Route::post('sarpras/bulk-update-location', [\App\Http\Controllers\Admin\SarprasController::class, 'bulkUpdateLocation'])->name('sarpras.bulk-update-location')->middleware('confirmed');

        // Sarpras Items (Shared)
        Route::get('sarpras/{sarpras}/next-item-code', [\App\Http\Controllers\Admin\SarprasController::class, 'getNextItemCode'])->name('sarpras.items.next-code');
        Route::get('sarpras/{sarpras}/items', [\App\Http\Controllers\Admin\SarprasController::class, 'getItems'])->name('sarpras.items.index');

        // Bulk operations must come before {item} parameter routes
        Route::post('sarpras/items/bulk-delete', [\App\Http\Controllers\Admin\SarprasController::class, 'bulkDeleteItems'])->name('sarpras.items.bulk-delete')->middleware('confirmed');
        Route::post('sarpras/items/bulk-update', [\App\Http\Controllers\Admin\SarprasController::class, 'bulkUpdateItems'])->name('sarpras.items.bulk-update')->middleware('confirmed');

        Route::post('sarpras/{sarpras}/items', [\App\Http\Controllers\Admin\SarprasController::class, 'storeItem'])->name('sarpras.items.store')->middleware('confirmed');
        Route::post('sarpras/items/{item}', [\App\Http\Controllers\Admin\SarprasController::class, 'updateItem'])->name('sarpras.items.update')->middleware('confirmed');
        Route::delete('sarpras/items/{item}', [\App\Http\Controllers\Admin\SarprasController::class, 'destroyItem'])->name('sarpras.items.destroy')->middleware('confirmed');
        Route::post('sarpras/items/{item}/restore', [\App\Http\Controllers\Admin\SarprasController::class, 'restoreItem'])->name('sarpras.items.restore')->middleware('confirmed');
        Route::delete('sarpras/{sarpras}/force', [\App\Http\Controllers\Admin\SarprasController::class, 'forceDestroy'])->name('sarpras.force-destroy')->middleware('confirmed');
        Route::delete('sarpras/items/{item}/force', [\App\Http\Controllers\Admin\SarprasController::class, 'forceDestroyItem'])->name('sarpras.items.force-destroy')->middleware('confirmed');

        // QR Code routes for Sarpras
        Route::post('sarpras/{id}/generate-qr', [\App\Http\Controllers\Admin\SarprasController::class, 'generateQrCode'])->name('sarpras.generate-qr');
        Route::get('sarpras/{id}/qr-code', [\App\Http\Controllers\Admin\SarprasController::class, 'showQrCode'])->name('sarpras.qr-code');
        Route::get('sarpras/{id}/download-qr', [\App\Http\Controllers\Admin\SarprasController::class, 'downloadQrCode'])->name('sarpras.download-qr');
        // Sarpras History (Requirement 11)
        Route::get('sarpras/{sarpras}/history', [\App\Http\Controllers\Admin\PengembalianController::class, 'historyBySarpras'])->name('sarpras.history');
    });

    // All authenticated users (Pengaduan for User)
    // Route::get('my-complaints', [\App\Http\Controllers\Admin\PengaduanController::class, 'myComplaints'])->name('my-complaints');
    // Route::post('complaints', [\App\Http\Controllers\Admin\PengaduanController::class, 'store'])->name('complaints.store');
    // Route::get('my-complaints/{id}', [\App\Http\Controllers\Admin\PengaduanController::class, 'showMine'])->name('my-complaints.show');

    // QR Code Routes
    Route::middleware(['role:admin,petugas'])->group(function () {
        Route::get('/qr/scan', [\App\Http\Controllers\QrCodeController::class, 'scanPage'])->name('qr.scan');
        Route::post('/qr/validate', [\App\Http\Controllers\QrCodeController::class, 'validateToken'])->name('qr.validate');
    });

    Route::post('/qr/generate', [\App\Http\Controllers\QrCodeController::class, 'generate'])->name('qr.generate');
    Route::get('/qr/{token}', [\App\Http\Controllers\QrCodeController::class, 'show'])->name('qr.show');
});

require __DIR__ . '/settings.php';
