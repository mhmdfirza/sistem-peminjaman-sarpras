<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // Update all existing pengaduan records to convert integer progress to empty array
        DB::statement("UPDATE pengaduan SET progress = '[]' WHERE progress IS NOT NULL");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Revert to integer 0
        DB::statement("UPDATE pengaduan SET progress = 0");
    }
};
