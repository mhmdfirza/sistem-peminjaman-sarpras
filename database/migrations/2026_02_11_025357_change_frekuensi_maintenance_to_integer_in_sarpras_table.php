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
        // Clear existing string data that can't be converted to integer
        \Illuminate\Support\Facades\DB::table('sarpras')->update(['frekuensi_maintenance' => null]);

        Schema::table('sarpras', function (Blueprint $table) {
            $table->integer('frekuensi_maintenance')->nullable()->change()->comment('Maintenance frequency in days');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('sarpras', function (Blueprint $table) {
            $table->string('frekuensi_maintenance')->nullable()->change();
        });
    }
};
