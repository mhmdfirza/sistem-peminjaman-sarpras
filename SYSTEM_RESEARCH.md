# Hasil Riset Sistem - Peminjaman Sarpras

Dokumen ini berisi rangkuman teknis hasil riset terhadap sistem yang sudah ada untuk keperluan penyusunan dokumentasi resmi.

## 1. Peran & Hak Akses (Roles)
Sistem memiliki 5 peran utama yang divalidasi melalui middleware:
- **Admin**: Akses penuh ke seluruh modul, manajemen user, manajemen data master (kategori, lokasi, departemen), dan laporan global.
- **Petugas**: Akses ke manajemen peminjaman di lokasi tugasnya, approval, proses pengambilan (Pickup), proses pengembalian (Return), dan penanganan pengaduan.
- **User / Guru / Murid**: Akses ke dashboard personal, pengajuan peminjaman, monitoring status, dan pengajuan pengaduan kerusakan.

## 2. Struktur Modul & Route
Berikut adalah pemetaan modul utama berdasarkan route `web.php`:

### A. Autentikasi
- Menggunakan Laravel Fortify dengan kustomisasi pada `LogoutController`.
- Endpoint: `/login`, `/logout`, `/csrf-token`.

### B. Dashboard (`DashboardController`)
- **Admin**: Statistik global (Total barang, kondisi, tren peminjaman, aktivitas terbaru).
- **Petugas**: Fokus pada item pending approval, return jatuh tempo hari ini, dan pengaduan aktif.
- **User**: Statistik personal, daftar barang tersedia (featured items), dan peringatan barang jatuh tempo (overdue).

### C. Peminjaman (`PeminjamanController`)
- **Workflow**: `waiting` -> `waiting_for_pick` (setelah approval) -> `on_loan` (setelah pickup) -> `completed` (setelah return).
- **Fitur Utama**: Double booking check (via `AvailabilityService`), perpanjangan otomatis (extension request).
- **QR Code**: Pickup QR (token-based) dan Return QR.

### D. Pengembalian (`PengembalianController`)
- **Fitur Utama**: Checklist kondisi barang saat kembali, perbandingan dengan kondisi saat pengambilan.
- **Sinkronisasi**: Update otomatis kondisi barang di master sarpras berdasarkan input pengembalian (misal: dari "Baik" ke "Rusak Berat").

### E. Pengaduan (`PengaduanController`)
- **Workflow**: `open` -> `in_progress` -> `resolved` / `closed`.
- **Interaksi**: Komentar sistem (log perubahan status/progress) dan foto bukti kerusakan.

### F. Pelaporan (`LaporanController`)
- Jenis laporan: Peminjaman, Pengembalian, Kondisi Barang, Pengaduan.
- **Asset Health**: Dashboard khusus monitoring kesehatan aset, aset yang paling sering rusak, dan rekomendasi unit.

## 3. Komponen Utama & Teknologi
- **Backend**: Laravel (PHP), Inertia.js.
- **Frontend**: React (TSX) dengan Tailwind CSS dan Lucide React.
- **Storage**: MinIO (Object Storage) untuk foto sarpras dan dokumentasi kerusakan.
- **Validasi Spesifik**:
  - `confirmed` middleware untuk aksi krusial (delete/update master data).
  - `AvailabilityService` untuk mencegah overlapping pendaftaran peminjaman.

## 4. Alur Bisnis Krusial
1. **Pengajuan**: User memilih barang & tanggal -> Sistem cek stok & ketersediaan tanggal.
2. **Persetujuan**: Petugas/Admin approve -> Stok dipotong otomatis -> QR Pickup dibuat.
3. **Pengambilan**: Petugas scan QR User -> Isi Checklist Awal -> Status `on_loan`.
4. **Pengembalian**: Petugas scan QR User -> Isi Checklist Akhir -> Perbandingan Kondisi -> Status `completed` -> Stok kembali bertambah (kecuali status Hilang).
