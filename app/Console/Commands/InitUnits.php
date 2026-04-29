<?php

namespace App\Console\Commands;

use App\Models\Sarpras;
use App\Models\SarprasUnit;
use App\Models\Lokasi;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class InitUnits extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'inventory:init-units {--force : Override existing units}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Initialize physical units for all master sarpras items that have none.';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('🚀 Initializing units for Master Sarpras...');

        $masters = Sarpras::all();
        $defaultLokasi = Lokasi::first() ?? Lokasi::create(['nama_lokasi' => 'Gudang Pusat', 'departemen_id' => 1]);

        $count = 0;
        foreach ($masters as $master) {
            // Check if units already exist
            if (!$this->option('force') && $master->units()->count() > 0) {
                continue;
            }

            DB::transaction(function () use ($master, $defaultLokasi, &$count) {
                // If the old system had a 'jumlah_stok' (not in new schema, but conceptually)
                // we'll just create 1 unit as a placeholder if it's missing.
                SarprasUnit::create([
                    'sarpras_id' => $master->id,
                    'kode_inventaris' => $master->kode . '-001',
                    'lokasi_id' => $defaultLokasi->id,
                    'kondisi' => 'baik',
                    'status' => 'available',
                    'tanggal_perolehan' => now(),
                    'catatan' => 'Auto-generated during initialization',
                ]);
                $count++;
            });
        }

        $this->info("✅ Done! Created $count units for " . $masters->count() . " master items.");
    }
}
