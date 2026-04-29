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
        Schema::table('peminjaman', function (Blueprint $table) {
            // QR Codes for pickup and return process
            $table->text('qr_code_pickup')->nullable()->after('status');
            $table->text('qr_code_return')->nullable()->after('qr_code_pickup');

            // Extension request fields
            $table->boolean('extension_requested')->default(false)->after('qr_code_return');
            $table->timestamp('extension_requested_at')->nullable()->after('extension_requested');
            $table->date('extension_new_return_date')->nullable()->after('extension_requested_at');
            $table->boolean('extension_approved')->nullable()->after('extension_new_return_date');
            $table->text('extension_rejection_reason')->nullable()->after('extension_approved');

            // Process tracking timestamps
            $table->timestamp('pickup_at')->nullable()->after('extension_rejection_reason');
            $table->timestamp('return_started_at')->nullable()->after('pickup_at');
            $table->timestamp('returned_at')->nullable()->after('return_started_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('peminjaman', function (Blueprint $table) {
            $table->dropColumn([
                'qr_code_pickup',
                'qr_code_return',
                'extension_requested',
                'extension_requested_at',
                'extension_new_return_date',
                'extension_approved',
                'extension_rejection_reason',
                'pickup_at',
                'return_started_at',
                'returned_at',
            ]);
        });
    }
};
