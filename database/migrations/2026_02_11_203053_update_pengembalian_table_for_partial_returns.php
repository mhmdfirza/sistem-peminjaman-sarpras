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
        Schema::table('pengembalian', function (Blueprint $table) {
            // Drop foreign key first because it relies on the index
            $table->dropForeign(['peminjaman_id']);

            // Drop unique constraint to allow multiple return records for one loan
            $table->dropUnique(['peminjaman_id']);

            // Add column to track quantity returned in this transaction
            $table->integer('jumlah_kembali')->after('peminjaman_id');

            // Re-add foreign key
            $table->foreign('peminjaman_id')->references('id')->on('peminjaman')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('pengembalian', function (Blueprint $table) {
            $table->unique('peminjaman_id');
            $table->dropColumn('jumlah_kembali');
        });
    }
};
