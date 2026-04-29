-- Script untuk migrasi data lama dari kolom kategori (string) ke category_id
-- Pastikan tabel categories sudah terisi sebelum menjalankan script ini

-- PERINGATAN: Backup database terlebih dahulu sebelum menjalankan script ini!

-- Step 1: Tambahkan category_id berdasarkan matching string kategori dengan nama_kategori
-- Contoh: Jika sarpras.kategori = 'Elektronik', maka set category_id ke ID kategori 'Elektronik'

UPDATE sarpras s
INNER JOIN categories c ON LOWER(TRIM(s.kategori)) = LOWER(TRIM(c.nama_kategori))
SET s.category_id = c.id
WHERE s.kategori IS NOT NULL;

-- Step 2: Untuk data yang tidak cocok, set ke kategori default (Elektronik - ID 1)
-- Atau bisa juga set ke NULL jika ingin manual review
UPDATE sarpras
SET category_id = 1
WHERE category_id IS NULL AND kategori IS NOT NULL;

-- Step 3: Set default keterangan berdasarkan pattern nama atau kategori
-- Contoh logic: Jika kategori adalah 'Alat Tulis' atau 'Kebersihan' = consumable
-- Sisanya = asset

-- Set consumable untuk kategori tertentu
UPDATE sarpras s
INNER JOIN categories c ON s.category_id = c.id
SET s.keterangan = 'consumable'
WHERE c.nama_kategori IN ('Alat Tulis', 'Kebersihan');

-- Set asset untuk sisanya (jika masih NULL)
UPDATE sarpras
SET keterangan = 'asset'
WHERE keterangan IS NULL;

-- Step 4: Verifikasi hasil migrasi
-- Cek apakah masih ada data dengan category_id NULL
SELECT COUNT(*) as count_null_category
FROM sarpras
WHERE category_id IS NULL;

-- Cek distribusi per kategori
SELECT c.nama_kategori, COUNT(*) as total_items
FROM sarpras s
INNER JOIN categories c ON s.category_id = c.id
GROUP BY c.id, c.nama_kategori
ORDER BY total_items DESC;

-- Cek distribusi per keterangan
SELECT keterangan, COUNT(*) as total_items
FROM sarpras
GROUP BY keterangan;

-- CATATAN:
-- 1. Script ini mengasumsikan data kategori (string) cocok dengan nama_kategori di tabel categories
-- 2. Untuk data yang tidak cocok, akan diset ke category_id = 1 (Elektronik)
-- 3. Logic keterangan bisa disesuaikan dengan kebutuhan
-- 4. Setelah migrasi berhasil, kolom 'kategori' akan dihapus oleh migration
