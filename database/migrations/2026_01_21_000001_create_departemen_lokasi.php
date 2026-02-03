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
        // create_departemen_table.php
        Schema::create('departemen', function (Blueprint $table) {
            $table->id();
            $table->string('nama_departemen');
            $table->text('deskripsi')->nullable();
            $table->timestamps();
        });

        // create_lokasi_table.php
        Schema::create('lokasi', function (Blueprint $table) {
            $table->id();
            $table->foreignId('departemen_id')->constrained('departemen');
            $table->string('nama_lokasi');
            $table->time('jam_operasional_buka')->nullable();
            $table->time('jam_operasional_tutup')->nullable();
            $table->integer('durasi_pinjam_max_hari')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('departemen');
        Schema::dropIfExists('lokasi');
    }
};
