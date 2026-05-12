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
            // Item checklist as JSON for detailed return tracking
            $table->json('items_checklist')->nullable()->after('peminjaman_id');

            // Completion tracking
            $table->boolean('is_complete')->default(false)->after('items_checklist');
            $table->text('incomplete_notes')->nullable()->after('is_complete');

            // Support multiple photos
            $table->json('photos')->nullable()->after('incomplete_notes');

            // Make old fields nullable for backward compatibility
            $table->string('kondisi_alat')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('pengembalian', function (Blueprint $table) {
            $table->dropColumn([
                'items_checklist',
                'is_complete',
                'incomplete_notes',
                'photos',
            ]);
        });
    }
};
