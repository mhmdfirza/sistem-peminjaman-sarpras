<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // create_sarpras_table.php
        Schema::create('sarpras', function (Blueprint $table) {
            $table->id();
            $table->string('kode')->unique();
            $table->string('nama');
            $table->foreignId('kategori_id')->constrained('kategori_sarpras');
            $table->foreignId('lokasi_id')->constrained('lokasi');
            $table->integer('jumlah_stok')->default(0);
            $table->string('kondisi_saat_ini');
            $table->timestamps();
        });

        // create_inspection_checklist_table.php
        Schema::create('inspection_checklist', function (Blueprint $table) {
            $table->id();
            $table->foreignId('sarpras_id')->constrained('sarpras');
            $table->string('item');
            $table->string('baseline_photo')->nullable();
            $table->string('kondisi_baseline');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('sarpras');
        Schema::dropIfExists('inspection_checklist');
    }
};
