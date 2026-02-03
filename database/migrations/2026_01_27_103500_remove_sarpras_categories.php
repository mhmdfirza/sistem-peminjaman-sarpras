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
            if (Schema::hasColumn('sarpras', 'kategori_id')) {
                // Drop foreign key if it exists
                // We assume the standard naming convention: table_column_foreign
                try {
                    $table->dropForeign(['kategori_id']);
                } catch (\Exception $e) {
                    // Ignore if FK doesn't exist
                }
                $table->dropColumn('kategori_id');
            }
        });

        Schema::dropIfExists('kategori_sarpras');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::create('kategori_sarpras', function (Blueprint $table) {
            $table->id();
            $table->string('nama');
            $table->text('deskripsi')->nullable();
            $table->timestamps();
        });

        Schema::table('sarpras', function (Blueprint $table) {
            $table->foreignId('kategori_id')->nullable()->constrained('kategori_sarpras');
        });
    }
};
