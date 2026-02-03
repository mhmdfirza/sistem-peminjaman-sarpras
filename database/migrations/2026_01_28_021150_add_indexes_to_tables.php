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
            // Indexes for frequent lookups and filters
            $table->index('kode');
            $table->index('nama');
            $table->index('status');
            $table->index('kondisi_saat_ini');
            $table->index('created_at'); // for sorting
        });

        Schema::table('categories', function (Blueprint $table) {
            $table->index('nama');
        });

        Schema::table('lokasi', function (Blueprint $table) {
            $table->index('nama_lokasi');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('sarpras', function (Blueprint $table) {
            $table->dropIndex(['kode']);
            $table->dropIndex(['nama']);
            $table->dropIndex(['status']);
            $table->dropIndex(['kondisi_saat_ini']);
            $table->dropIndex(['created_at']);
        });

        Schema::table('categories', function (Blueprint $table) {
            $table->dropIndex(['nama']);
        });

        Schema::table('lokasi', function (Blueprint $table) {
            $table->dropIndex(['nama_lokasi']);
        });
    }
};
