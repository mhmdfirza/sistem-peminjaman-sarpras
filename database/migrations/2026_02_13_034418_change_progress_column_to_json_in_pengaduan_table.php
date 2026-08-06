<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     * SQLite-compatible: drop + re-add column instead of ->change() for type alteration.
     */
    public function up(): void
    {
        Schema::table('pengaduan', function (Blueprint $table) {
            $table->dropColumn('progress');
        });

        Schema::table('pengaduan', function (Blueprint $table) {
            $table->json('progress')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('pengaduan', function (Blueprint $table) {
            $table->dropColumn('progress');
        });

        Schema::table('pengaduan', function (Blueprint $table) {
            $table->integer('progress')->default(0);
        });
    }
};
