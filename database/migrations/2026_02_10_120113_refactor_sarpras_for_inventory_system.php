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
        Schema::disableForeignKeyConstraints();

        // 1. Drop existing tables to start fresh with new design
        Schema::dropIfExists('inspection_checklist');
        Schema::dropIfExists('peminjaman_details'); // In case it exists
        Schema::dropIfExists('peminjaman');
        Schema::dropIfExists('sarpras_units');
        Schema::dropIfExists('sarpras');

        // 2. Create 'sarpras' table (Master Barang / Template)
        Schema::create('sarpras', function (Blueprint $table) {
            $table->id();
            $table->string('kode')->unique(); // Master Item Code (e.g., BRG-LPT)
            $table->string('nama');
            $table->foreignId('category_id')->nullable()->constrained('categories')->onDelete('set null');
            $table->string('merk_tipe')->nullable();
            $table->text('spesifikasi')->nullable();
            $table->string('image')->nullable();
            $table->enum('keterangan', ['asset', 'consumable'])->default('asset');
            $table->string('frekuensi_maintenance')->nullable(); // e.g., 'bulanan', 'semesteran'
            $table->timestamps();
            $table->softDeletes();
        });

        // 3. Create 'sarpras_units' table (Physical Units)
        Schema::create('sarpras_units', function (Blueprint $table) {
            $table->id();
            $table->foreignId('sarpras_id')->constrained('sarpras')->onDelete('cascade');
            $table->string('kode_inventaris')->unique(); // Unique QR/Unit Code
            $table->string('qr_code_path')->nullable();
            $table->foreignId('lokasi_id')->constrained('lokasi')->onDelete('cascade');
            $table->enum('kondisi', ['baik', 'rusak_ringan', 'rusak_berat'])->default('baik');
            $table->enum('status', ['available', 'on_loan', 'maintenance', 'inactive', 'lost', 'broken'])->default('available');
            $table->date('tanggal_perolehan')->nullable();
            $table->string('sumber_dana')->nullable();
            $table->decimal('harga_perolehan', 15, 2)->nullable();
            $table->date('tanggal_maintenance')->nullable(); // Next schedule
            $table->text('catatan')->nullable();
            $table->foreignId('parent_id')->nullable()->constrained('sarpras_units')->onDelete('set null');
            $table->timestamps();
            $table->softDeletes();
        });

        // 4. Recreate 'peminjaman' table (Transaction Record)
        Schema::create('peminjaman', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users');
            $table->foreignId('sarpras_id')->constrained('sarpras'); // Which master item
            $table->integer('jumlah')->default(1);
            $table->text('keperluan')->nullable();
            $table->date('tanggal_pinjam');
            $table->date('tanggal_kembali');
            $table->enum('status_peminjaman', ['pending', 'disetujui', 'ditolak', 'sedang_dipinjam', 'selesai', 'terlambat'])->default('pending');
            $table->timestamps();
        });

        // 5. Create 'peminjaman_units' (Link Peminjaman to specific Units)
        Schema::create('peminjaman_units', function (Blueprint $table) {
            $table->id();
            $table->foreignId('peminjaman_id')->constrained('peminjaman')->onDelete('cascade');
            $table->foreignId('sarpras_unit_id')->constrained('sarpras_units')->onDelete('cascade');
            $table->string('kondisi_keluar')->nullable();
            $table->string('kondisi_kembali')->nullable();
            $table->timestamps();
        });

        Schema::enableForeignKeyConstraints();
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::disableForeignKeyConstraints();
        Schema::dropIfExists('peminjaman_units');
        Schema::dropIfExists('peminjaman');
        Schema::dropIfExists('sarpras_units');
        Schema::dropIfExists('sarpras');
        Schema::enableForeignKeyConstraints();
    }
};
