<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('sarpras', function (Blueprint $table) {
            // Tambahkan kolom frekuensi_maintenance untuk monitoring jadwal maintenance
            // Enum untuk frekuensi maintenance yang realistis
            $table->enum('frekuensi_maintenance', [
                'harian',       // Maintenance harian (misal: kebersihan)
                'mingguan',     // Maintenance mingguan 
                'bulanan',      // Maintenance bulanan
                'triwulan',     // Maintenance setiap 3 bulan
                'semesteran',   // Maintenance setiap 6 bulan
                'tahunan'       // Maintenance tahunan
            ])->nullable()->after('tanggal_maintenance');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('sarpras', function (Blueprint $table) {
            $table->dropColumn('frekuensi_maintenance');
        });
    }
};
