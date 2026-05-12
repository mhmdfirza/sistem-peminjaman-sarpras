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
            // Drop kolom kategori (string)
            $table->dropColumn('kategori');

            // Tambahkan kolom keterangan untuk jenis barang
            $table->enum('keterangan', ['asset', 'consumable'])->after('nama')->default('asset');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('sarpras', function (Blueprint $table) {
            // Kembalikan kolom kategori
            $table->string('kategori')->after('nama')->nullable();

            // Drop kolom keterangan
            $table->dropColumn('keterangan');
        });
    }
};
