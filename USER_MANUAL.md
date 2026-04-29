# Panduan Penggunaan (User Manual) — Sistem Peminjaman Sarpras

Panduan ini disusun untuk memberikan instruksi operasional yang sistematis bagi seluruh pengguna Sistem Peminjaman Sarana dan Prasarana (Sarpras).

## 1. Pendahuluan
Sistem Peminjaman Sarpras adalah platform digital terintegrasi yang dirancang untuk mempermudah manajemen reservasi, pemantauan, dan pemeliharaan aset sekolah/organisasi. Sistem ini mengedepankan akuntabilitas melalui sistem verifikasi QR Code dan pemeriksaan fisik berbasis daftar periksa (checklist).

---

## 2. Panduan Pengguna — ROLE USER (Siswa/Guru/Pegawai)
Tujuan utama Role User adalah melakukan peminjaman barang dan memantau aset yang sedang dibawa.

### A. Akses dan Dashboard
1.  **Login**: Masukkan username dan password yang telah didaftarkan oleh Admin.
2.  **Dashboard**: Di halaman utama, Anda dapat melihat ringkasan peminjaman aktif, status pengajuan, dan peringatan jika ada barang yang terlambat dikembalikan.

### B. Prosedur Peminjaman Barang
1.  **Cari Barang**: Gunakan fitur pencarian atau katalog pada Dashboard untuk menemukan barang yang tersedia.
2.  **Buat Pengajuan**: Klik tombol **"Peminjaman Baru"**, pilih barang, masukkan jumlah, tanggal rencana pinjam, dan tanggal rencana kembali.
3.  **Tujuan Pinjam**: Isi alasan penggunaan barang secara jelas untuk mempermudah proses persetujuan oleh petugas.
4.  **Pantau Status**: Cek menu **"Daftar Peminjaman"**. Status akan berubah dari `Menunggu` menjadi `Disetujui` jika disetujui petugas.

### C. Proses Pengambilan Barang (Pickup)
1.  **Tampilkan QR**: Jika status sudah `Disetujui`, klik detail peminjaman dan pilih **"Tampilkan Tiket QR"**.
2.  **Verifikasi**: Tunjukkan QR Code tersebut kepada petugas di lokasi barang untuk di-scan.
3.  **Checklist Awal**: Pastikan Anda ikut memeriksa kondisi barang bersama petugas sebelum membawanya.

### D. Pengaduan Kerusakan
1.  Jika barang yang dipinjam mengalami kendala, buka menu **"Pengaduan"**.
2.  Klik **"Buat Pengaduan"**, pilih barang yang bermasalah, sampaikan deskripsi kerusakan, dan unggah foto bukti jika diperlukan.

---

## 3. Panduan Pengguna — ROLE PETUGAS
Tujuan utama Role Petugas adalah mengelola aliran fisik barang dan melakukan verifikasi di lapangan.

### A. Manajemen Pengajuan (Approval)
1.  Buka menu **"Peminjaman"**. Cari pengajuan baru dengan status `Menunggu`.
2.  Tinjau alasan peminjaman dan ketersediaan stok fisik.
3.  Klik **"Setujui"** (Approve) untuk memberikan hak akses pickup kepada user, atau **"Tolak"** (Reject) dengan menyertakan alasan yang jelas.

### B. Proses Serah Terima (Pickup)
1.  Buka fitur **"Scan QR"** pada aplikasi petugas.
2.  Scan QR Code yang ditunjukkan oleh User.
3.  **Isi Checklist**: Petugas WAJIB mengisi form kondisi fisik barang (Baik/Cacat) dan memeriksa kelengkapan sebelum memberikan barang kepada user.
4.  Klik **"Konfirmasi Pengambilan"** untuk mengubah status menjadi `Sedang Dipinjam`.

### C. Proses Pengembalian (Return)
1.  Scan QR Code Pengembalian milik User (atau cari kode peminjaman di sistem).
2.  **Bandingkan Kondisi**: Lakukan pemeriksaan fisik ulang. Gunakan form evaluasi untuk membandingkan kondisi saat ini dengan kondisi awal saat pickup.
3.  **Update Database**: Jika barang rusak/hilang, perbarui status kondisi barang pada form tersebut.
4.  Klik **"Selesaikan Pengembalian"** agar stok barang kembali masuk ke sistem secara otomatis.

---

## 4. Panduan Pengguna — ROLE ADMIN
Tujuan utama Role Admin adalah pengawasan sistem dan manajemen data jangka panjang.

### A. Manajemen Data Master
1.  **User**: Menambah, mengedit, atau menonaktifkan akun pengguna dan petugas.
2.  **Sarpras**: Mengelola katalog barang, mengunggah foto produk, dan mengatur penempatan lokasi aset.
3.  **Lokasi & Departemen**: Mengatur struktur organisasi tempat aset berada.

### B. Monitoring dan Pelaporan
1.  **Audit Trail**: Memantau log aktivitas untuk melihat siapa yang melakukan perubahan data sensitif.
2.  **Export Laporan**: Mengunduh rekapitulasi peminjaman dan pengembalian dalam format PDF untuk keperluan arsip resmi.
3.  **Asset Health**: Memantau dashboard kesehatan aset untuk melihat unit mana yang perlu segera diganti atau dilakukan pemeliharaan rutin.

---

## 5. Aturan & Catatan Penting
*   **Keamanan Akun**: Jangan membagikan kredensial login kepada pihak lain. Segala aktivitas akan tercatat atas nama akun Anda.
*   **Verifikasi Fisik**: Petugas dilarang melewati tahapan checklist fisik demi akurasi data aset.
*   **Sanksi Keterlambatan**: Keterlambatan pengembalian tanpa koordinasi akan memicu status `Overdue` yang dapat membatasi hak peminjaman di masa mendatang.
