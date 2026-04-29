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
        Schema::create('checklist_kondisi', function (Blueprint $table) {
            $table->id();
            $table->foreignId('peminjaman_id')->constrained('peminjaman')->onDelete('cascade');
            $table->foreignId('sarpras_id')->constrained('sarpras')->onDelete('cascade');
            $table->enum('type', ['pickup', 'return']); // pickup = baseline, return = comparison
            $table->string('item_name'); // e.g. "Body Laptop", "Charger", "Tas"
            $table->enum('condition_status', ['baik', 'rusak', 'hilang', 'tidak_ada'])->default('baik');
            $table->text('note')->nullable();
            $table->foreignId('created_by')->constrained('users'); // Petugas who checked
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('checklist_kondisis');
    }
};
