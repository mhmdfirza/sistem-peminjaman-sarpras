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
        // Update peminjaman table
        Schema::table('peminjaman', function (Blueprint $table) {
            $table->string('kode_peminjaman')->unique()->after('id');
            $table->text('tujuan_peminjaman')->nullable()->after('jumlah');
            $table->foreignId('petugas_id')->nullable()->after('user_id')->constrained('users');
            $table->text('alasan_ditolak')->nullable()->after('status');

            // Update status default value
            $table->string('status')->default('menunggu')->change();
        });

        // Update pengembalian table
        Schema::table('pengembalian', function (Blueprint $table) {
            $table->string('kondisi_awal')->nullable()->after('peminjaman_id');
            $table->foreignId('petugas_id')->nullable()->after('peminjaman_id')->constrained('users');
        });

        // Update pengaduan table
        Schema::table('pengaduan', function (Blueprint $table) {
            $table->string('foto_url')->nullable()->after('jenis_sarpras');
            $table->foreignId('petugas_id')->nullable()->after('user_id')->constrained('users');

            // Update status default
            $table->string('status')->default('baru')->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('peminjaman', function (Blueprint $table) {
            $table->dropColumn(['kode_peminjaman', 'tujuan_peminjaman', 'alasan_ditolak']);
            $table->dropForeign(['petugas_id']);
            $table->dropColumn('petugas_id');
        });

        Schema::table('pengembalian', function (Blueprint $table) {
            $table->dropColumn('kondisi_awal');
            $table->dropForeign(['petugas_id']);
            $table->dropColumn('petugas_id');
        });

        Schema::table('pengaduan', function (Blueprint $table) {
            $table->dropColumn('foto_url');
            $table->dropForeign(['petugas_id']);
            $table->dropColumn('petugas_id');
        });
    }
};
