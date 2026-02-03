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
        // Add item details directly to sarpras table
        Schema::table('sarpras', function (Blueprint $table) {
            $table->string('image')->nullable()->after('nama');
            $table->date('tanggal_maintenance')->nullable()->after('kondisi_saat_ini');
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('sarpras', function (Blueprint $table) {
            $table->dropColumn('image');
            $table->dropColumn('tanggal_maintenance');
            $table->dropSoftDeletes();
        });
    }
};
