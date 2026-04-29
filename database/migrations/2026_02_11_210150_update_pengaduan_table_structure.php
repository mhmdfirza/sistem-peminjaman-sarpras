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
        // 1. Update 'pengaduan' table
        Schema::table('pengaduan', function (Blueprint $table) {
            // Check and add departemen_id
            if (!Schema::hasColumn('pengaduan', 'departemen_id')) {
                $table->foreignId('departemen_id')->nullable()->after('user_id')->constrained('departemen')->onDelete('cascade');
            }

            // Check and add barang_id
            if (!Schema::hasColumn('pengaduan', 'barang_id')) {
                $table->foreignId('barang_id')->nullable()->after('departemen_id')->constrained('sarpras')->onDelete('cascade');
            }

            // Check and add progress
            if (!Schema::hasColumn('pengaduan', 'progress')) {
                $table->integer('progress')->default(0)->after('status');
            }

            // Check and add petugas_id
            if (!Schema::hasColumn('pengaduan', 'petugas_id')) {
                $table->foreignId('petugas_id')->nullable()->after('progress')->constrained('users')->onDelete('set null');
            }

            // Remove old column 'jenis_sarpras'
            if (Schema::hasColumn('pengaduan', 'jenis_sarpras')) {
                $table->dropColumn('jenis_sarpras');
            }

            // Remove 'foto_url' if it exists or keep it? Requirement: "lampiran jika opsional". 
            // Existing model says 'foto_url' in fillable but migration didn't show it in create_pengaduan_dan_log.php? 
            // create_pengaduan_dan_log.php had: judul, deskripsi, lokasi, jenis_sarpras, status. No foto_url. 
            // So if I want to support "lampiran", I should add 'image' or 'foto_url'.
            // I'll add 'image' for consistency with Sarpras model which uses 'image'.
            if (!Schema::hasColumn('pengaduan', 'image')) {
                $table->string('image')->nullable()->after('barang_id');
            }
        });

        // 2. Rename 'catatan_pengaduan' table to 'pengaduan_komentar'
        if (Schema::hasTable('catatan_pengaduan') && !Schema::hasTable('pengaduan_komentar')) {
            Schema::rename('catatan_pengaduan', 'pengaduan_komentar');
        }

        // 3. Update columns in 'pengaduan_komentar'
        Schema::table('pengaduan_komentar', function (Blueprint $table) {
            if (Schema::hasColumn('pengaduan_komentar', 'catatan')) {
                $table->renameColumn('catatan', 'isi_komentar');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Reverse column rename
        if (Schema::hasTable('pengaduan_komentar')) {
            Schema::table('pengaduan_komentar', function (Blueprint $table) {
                if (Schema::hasColumn('pengaduan_komentar', 'isi_komentar')) {
                    $table->renameColumn('isi_komentar', 'catatan');
                }
            });
        }

        // Reverse table rename
        if (Schema::hasTable('pengaduan_komentar') && !Schema::hasTable('catatan_pengaduan')) {
            Schema::rename('pengaduan_komentar', 'catatan_pengaduan');
        }

        Schema::table('pengaduan', function (Blueprint $table) {
            if (Schema::hasColumn('pengaduan', 'departemen_id')) {
                $table->dropForeign(['departemen_id']);
                $table->dropColumn('departemen_id');
            }
            if (Schema::hasColumn('pengaduan', 'barang_id')) {
                $table->dropForeign(['barang_id']);
                $table->dropColumn('barang_id');
            }
            if (Schema::hasColumn('pengaduan', 'progress')) {
                $table->dropColumn('progress');
            }
            if (Schema::hasColumn('pengaduan', 'petugas_id')) {
                $table->dropForeign(['petugas_id']);
                $table->dropColumn('petugas_id');
            }
            if (Schema::hasColumn('pengaduan', 'image')) {
                $table->dropColumn('image');
            }
            if (!Schema::hasColumn('pengaduan', 'jenis_sarpras')) {
                $table->string('jenis_sarpras')->nullable();
            }
        });
    }
};
