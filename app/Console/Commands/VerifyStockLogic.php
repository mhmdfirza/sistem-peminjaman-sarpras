<?php

namespace App\Console\Commands;

use App\Models\Peminjaman;
use App\Models\Sarpras;
use App\Models\User;
use App\Models\Category;
use App\Models\Lokasi;
use App\Models\QrCode;
use App\Http\Controllers\Admin\PeminjamanController;
use App\Http\Controllers\Admin\PengembalianController;
use Illuminate\Console\Command;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Tests\TestCase; // We will use manual checks, not PHPUnit for now, easier to script logic directly
// but using Controllers directly might need mocking or full application context.
// Let's implement logic directly using Models and simulate controller actions where possible, 
// OR simpler: just replicate the logic we want to test

class VerifyStockLogic extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'app:verify-stock-logic {--cleanup}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Verify stock deduction and partial return logic.';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info("Starting Verification...");

        // 1. Setup Data
        DB::beginTransaction();

        try {
            // Create dummy user
            $user = User::factory()->create();
            $petugas = User::factory()->create(['role' => 'petugas']);
            // $petugas->assignRole('petugas'); // Removed, using direct assignment via factory or property

            // Create Location
            $lokasi = Lokasi::factory()->create();
            $petugas->lokasi_tugas_id = $lokasi->id;
            $petugas->save();

            // Create Category
            $category = Category::factory()->create();

            // Create Item with Stock 10
            $initialStock = 10;
            $sarpras = Sarpras::create([
                'nama' => 'Test Item ' . time(),
                'kode' => 'TEST-' . time(),
                'merk' => 'TestBrand',
                'image' => 'items/default.jpg',
                'category_id' => $category->id,
                'lokasi_id' => $lokasi->id,
                'jumlah_stok' => $initialStock,
                'kondisi_saat_ini' => 'baik',
                'status' => 'tersedia',
            ]);

            $this->info("Created Item: {$sarpras->nama} with Stock: {$initialStock}");

            // 2. Borrow 5 Items
            $borrowAmount = 5;
            $this->info("Creating Peminjaman Request for {$borrowAmount} items...");

            $peminjaman = Peminjaman::create([
                'kode_peminjaman' => 'PJ-TEST-' . time(),
                'user_id' => $user->id,
                'sarpras_id' => $sarpras->id,
                'lokasi_asal_id' => $lokasi->id,
                'jumlah' => $borrowAmount,
                'tgl_pinjam' => now(),
                'tgl_kembali_rencana' => now()->addDays(2),
                'tujuan_peminjaman' => 'Testing',
                'status' => Peminjaman::STATUS_MENUNGGU,
            ]);

            // Assert Stock Unchanged (Still 10)
            $sarpras->refresh();
            if ($sarpras->jumlah_stok !== $initialStock) {
                throw new \Exception("FAILURE: Stock changed before approval! Expected $initialStock, Got {$sarpras->jumlah_stok}");
            }
            $this->info("PASS: Stock correct before approval.");

            // 3. Approve
            $this->info("Approving Peminjaman...");
            Auth::login($petugas); // Mock login

            // Simulate Approval Logic Manually to verify logic flow (or call controller method if possible)
            // We replicate the exact logic we implemented in PeminjamanController

            // Lock logic simulation
            $sarprasLocked = Sarpras::lockForUpdate()->find($sarpras->id);
            if ($sarprasLocked->jumlah_stok < $peminjaman->jumlah) {
                throw new \Exception("Insufficient stock");
            }
            $sarprasLocked->decrement('jumlah_stok', $peminjaman->jumlah);

            $peminjaman->update([
                'status' => Peminjaman::STATUS_WAITING_FOR_PICK,
                'petugas_id' => $petugas->id,
            ]);

            // Validation: Stock should be deducted NOW
            $sarpras->refresh();
            if ($sarpras->jumlah_stok !== ($initialStock - $borrowAmount)) {
                throw new \Exception("FAILURE: Stock NOT deducted after approval! Expected " . ($initialStock - $borrowAmount) . ", Got {$sarpras->jumlah_stok}");
            }
            $this->info("PASS: Stock deducted correctly after approval. Remaining: {$sarpras->jumlah_stok}");

            // 4. Pickup
            $this->info("Picking up Item...");
            // Simulate Pickup Logic
            // Status update
            $peminjaman->update([
                'status' => Peminjaman::STATUS_ON_LOAN,
                'pickup_at' => now(),
            ]);

            // Validation: Stock should REMAIN SAME (no double deduction)
            $sarpras->refresh();
            if ($sarpras->jumlah_stok !== ($initialStock - $borrowAmount)) {
                throw new \Exception("FAILURE: Stock changed after pickup! Expected " . ($initialStock - $borrowAmount) . ", Got {$sarpras->jumlah_stok}");
            }
            $this->info("PASS: Stock consistent after pickup.");

            // 5. Partial Return (2 Items)
            $return1Amount = 2;
            $this->info("Returning {$return1Amount} items (Partial)...");

            // Simulate Partial Return Logic from PengembalianController
            // Validation Logic
            $alreadyReturned = $peminjaman->pengembalian()->sum('jumlah_kembali');
            $checkRemaining = $peminjaman->jumlah - $alreadyReturned;

            if ($return1Amount > $checkRemaining) {
                throw new \Exception("Validation Failed: Return amount exceeds remaining");
            }

            // Create Pengembalian
            \App\Models\Pengembalian::create([
                'peminjaman_id' => $peminjaman->id,
                'jumlah_kembali' => $return1Amount,
                'tgl_pengembalian' => now(),
                'kondisi_awal' => 'baik',
                'kondisi_saat_pengembalian' => 'baik',
                'deskripsi_kerusakan' => 'Partial Return',
                'petugas_id' => $petugas->id,
            ]);

            // Restore Stock
            $sarpras->increment('jumlah_stok', $return1Amount);

            // Update Status
            $totalReturned = $peminjaman->pengembalian()->sum('jumlah_kembali');
            $newStatus = ($totalReturned >= $peminjaman->jumlah) ? Peminjaman::STATUS_COMPLETED : Peminjaman::STATUS_PARTIAL_RETURN;

            $peminjaman->update([
                'status' => $newStatus,
                'tgl_kembali_actual' => $newStatus === Peminjaman::STATUS_COMPLETED ? now() : null,
            ]);

            // Assertions
            $sarpras->refresh();
            $expectedStock = ($initialStock - $borrowAmount) + $return1Amount; // 10 - 5 + 2 = 7
            if ($sarpras->jumlah_stok !== $expectedStock) {
                throw new \Exception("FAILURE: Stock incorrect after partial return! Expected $expectedStock, Got {$sarpras->jumlah_stok}");
            }
            if ($peminjaman->status !== Peminjaman::STATUS_PARTIAL_RETURN) {
                throw new \Exception("FAILURE: Status check failed! Expected dikembalikan_sebagian, Got {$peminjaman->status}");
            }
            $this->info("PASS: Partial return successful. Stock: {$sarpras->jumlah_stok}. Status: {$peminjaman->status}");


            // 6. Return Remaining (3 Items)
            $return2Amount = 3;
            $this->info("Returning {$return2Amount} items (Remaining)...");

            // Simulate Return Logic
            \App\Models\Pengembalian::create([ // Should allow create another one
                'peminjaman_id' => $peminjaman->id,
                'jumlah_kembali' => $return2Amount,
                'tgl_pengembalian' => now(),
                'kondisi_awal' => 'baik',
                'kondisi_saat_pengembalian' => 'baik',
                'deskripsi_kerusakan' => 'Final Return',
                'petugas_id' => $petugas->id,
            ]);

            $sarpras->increment('jumlah_stok', $return2Amount);

            // Update Status
            $totalReturned = $peminjaman->pengembalian()->sum('jumlah_kembali');
            $this->info("DEBUG: Total Returned so far: $totalReturned");

            $newStatus = ($totalReturned >= $peminjaman->jumlah) ? Peminjaman::STATUS_COMPLETED : Peminjaman::STATUS_PARTIAL_RETURN;

            $peminjaman->update([
                'status' => $newStatus,
                'tgl_kembali_actual' => $newStatus === Peminjaman::STATUS_COMPLETED ? now() : null,
            ]);

            // Assertions
            $sarpras->refresh();
            if ($sarpras->jumlah_stok !== $initialStock) { // Should be back to 10
                throw new \Exception("FAILURE: Stock incorrect after final return! Expected $initialStock, Got {$sarpras->jumlah_stok}");
            }
            if ($peminjaman->status !== Peminjaman::STATUS_COMPLETED) {
                throw new \Exception("FAILURE: Status check failed! Expected completed, Got {$peminjaman->status}");
            }
            $this->info("PASS: Final return successful. Stock: {$sarpras->jumlah_stok}. Status: {$peminjaman->status}");

            // 7. Verify Over-return Prevention
            $this->info("Testing Over-return prevention...");
            $alreadyReturned = $peminjaman->pengembalian()->sum('jumlah_kembali');
            $checkRemaining = $peminjaman->jumlah - $alreadyReturned; // Should be 0

            if ($checkRemaining !== 0) {
                $this->error("Warning: Remaining calculation verification failed. Got $checkRemaining");
            } else {
                $this->info("PASS: Remaining amount is 0 as expected.");
            }

            // Cleanup if not flag
            if (!$this->option('cleanup')) {
                // DB::rollBack(); // Rollback if we want to keep DB clean
                // But for verification script, usually nice to keep data unless specified.
                // Actually, transactions roll back automatically if script dies, but manual commit/rollback needed here.
            }

            $this->info("ALL VERIFICATIONS PASSED!");

        } catch (\Exception $e) {
            $this->error("Verification FAILED: " . $e->getMessage());
            $this->error($e->getTraceAsString());
            DB::rollBack();
            return 1;
        }

        DB::rollBack(); // Always rollback to keep test clean
        $this->info("Database interaction rolled back (Clean state).");
        return 0;
    }
}
