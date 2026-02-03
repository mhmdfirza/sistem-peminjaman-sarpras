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
        // create_peminjaman_table.php
        Schema::create('peminjaman', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users');
            $table->foreignId('sarpras_id')->constrained('sarpras');
            $table->foreignId('lokasi_asal_id')->constrained('lokasi');
            $table->integer('jumlah');
            $table->timestamp('tgl_pinjam');
            $table->timestamp('tgl_kembali_rencana')->nullable();
            $table->timestamp('tgl_kembali_actual')->nullable();
            $table->string('status'); // pending, dipinjam, dll
            $table->timestamps();
        });

        // create_pengembalian_table.php
        Schema::create('pengembalian', function (Blueprint $table) {
            $table->id();
            $table->foreignId('peminjaman_id')->unique()->constrained('peminjaman');
            $table->timestamp('tgl_pengembalian');
            $table->string('kondisi_alat');
            $table->text('deskripsi_kerusakan')->nullable();
            $table->string('foto_url')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('peminjaman');
        Schema::dropIfExists('pengembalian');
    }
};
