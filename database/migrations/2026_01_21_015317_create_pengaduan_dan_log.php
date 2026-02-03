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
        // create_pengaduan_table.php
        Schema::create('pengaduan', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users');
            $table->string('judul');
            $table->text('deskripsi');
            $table->string('lokasi');
            $table->string('jenis_sarpras');
            $table->string('status'); // open, in-progress, resolved
            $table->timestamps();
        });

        // create_catatan_pengaduan_table.php
        Schema::create('catatan_pengaduan', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pengaduan_id')->constrained('pengaduan');
            $table->foreignId('user_id')->constrained('users');
            $table->text('catatan');
            $table->timestamps();
        });

        // create_activity_logs_table.php
        Schema::create('activity_log', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users');
            $table->string('aksi');
            $table->text('deskripsi');
            $table->timestamp('timestamp')->useCurrent();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pengaduan');
        Schema::dropIfExists('catatan_pengaduan');
        Schema::dropIfExists('activity_log');
    }
};