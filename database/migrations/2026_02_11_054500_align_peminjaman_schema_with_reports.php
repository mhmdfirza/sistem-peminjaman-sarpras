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
        Schema::table('peminjaman', function (Blueprint $table) {
            // Rename columns to match report expectations
            $table->renameColumn('tanggal_pinjam', 'tgl_pinjam');
            $table->renameColumn('tanggal_kembali', 'tgl_kembali');
            $table->renameColumn('status_peminjaman', 'status');

            // Add missing columns required by reports and other components
            $table->string('kode_peminjaman')->unique()->after('id')->nullable(); // Nullable initially for existing data
            $table->foreignId('petugas_id')->nullable()->after('user_id')->constrained('users')->onDelete('set null');
            $table->foreignId('lokasi_asal_id')->nullable()->after('sarpras_id')->constrained('lokasi')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('peminjaman', function (Blueprint $table) {
            $table->dropForeign(['petugas_id']);
            $table->dropForeign(['lokasi_asal_id']);
            $table->dropColumn(['kode_peminjaman', 'petugas_id', 'lokasi_asal_id']);

            $table->renameColumn('tgl_pinjam', 'tanggal_pinjam');
            $table->renameColumn('tgl_kembali', 'tanggal_kembali');
            $table->renameColumn('status', 'status_peminjaman');
        });
    }
};
