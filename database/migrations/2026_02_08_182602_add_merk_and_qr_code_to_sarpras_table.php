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
            // Add merk column after nama (nullable because not all items have brands)
            $table->string('merk', 255)->nullable()->after('nama');

            // Add qr_code column to store QR code data/path
            $table->text('qr_code')->nullable()->after('image');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('sarpras', function (Blueprint $table) {
            $table->dropColumn(['merk', 'qr_code']);
        });
    }
};
