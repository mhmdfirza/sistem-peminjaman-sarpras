// Mock Data for Asset Health Report Page
// This provides realistic data for all sections of the report

export interface AssetHealthSummary {
    totalAssets: number;
    severelyDamaged: number;
    needsMaintenance: number;
    lostAssets: number;
    healthyPercent: number;
}

export interface DamagedAsset {
    id: number;
    nama_aset: string;
    kategori: string;
    lokasi: string;
    kondisi_terakhir: 'Rusak Berat' | 'Butuh Maintenance';
    tanggal_update: string;
    durasi_rusak_hari: number;
    status_maintenance: 'Belum Ditangani' | 'Dalam Perbaikan' | 'Selesai';
}

export interface TopDamagedAsset {
    ranking: number;
    nama_aset: string;
    kategori: string;
    jumlah_kerusakan: number;
    kerusakan_terakhir: string;
    status_saat_ini: string;
}

export interface LostAsset {
    id: number;
    nama_aset: string;
    kategori: string;
    lokasi_terakhir: string;
    tanggal_hilang: string;
    peminjam_terakhir: string;
    nomor_peminjaman: string;
    status_tindak_lanjut: 'Dilaporkan' | 'Dalam Investigasi' | 'Ditemukan' | 'Diganti';
}

export interface MaintenanceEvent {
    id: number;
    tanggal: string;
    jenis: 'Rusak Ringan' | 'Rusak Berat' | 'Maintenance' | 'Diperbaiki';
    catatan: string;
    petugas: string;
    foto?: string;
}

export interface AssetRecommendation {
    id: number;
    nama_aset: string;
    kategori: string;
    frekuensi_rusak: number;
    kondisi_terakhir: string;
    rekomendasi: 'Ganti Unit' | 'Maintenance Rutin' | 'Tambah Stok' | 'Monitor';
    alasan: string;
}

export interface ConditionDistribution {
    name: string;
    value: number;
    color: string;
}

export interface DamageByCategoryData {
    kategori: string;
    jumlah: number;
}

export interface MonthlyDamageTrend {
    bulan: string;
    jumlah_rusak: number;
}

// Summary Statistics
export const mockAssetHealthSummary: AssetHealthSummary = {
    totalAssets: 1204,
    severelyDamaged: 23,
    needsMaintenance: 45,
    lostAssets: 6,
    healthyPercent: 94,
};

// Damaged Assets List
export const mockDamagedAssets: DamagedAsset[] = [
    {
        id: 1,
        nama_aset: 'Proyektor Epson EB-X41',
        kategori: 'Multimedia',
        lokasi: 'Lab Komputer 1',
        kondisi_terakhir: 'Rusak Berat',
        tanggal_update: '2026-01-28',
        durasi_rusak_hari: 5,
        status_maintenance: 'Dalam Perbaikan',
    },
    {
        id: 2,
        nama_aset: 'Laptop Lenovo ThinkPad X1',
        kategori: 'Komputer',
        lokasi: 'Ruang Multimedia',
        kondisi_terakhir: 'Rusak Berat',
        tanggal_update: '2026-01-25',
        durasi_rusak_hari: 8,
        status_maintenance: 'Belum Ditangani',
    },
    {
        id: 3,
        nama_aset: 'Printer Canon IP2770',
        kategori: 'Printer',
        lokasi: 'Kantor TU',
        kondisi_terakhir: 'Butuh Maintenance',
        tanggal_update: '2026-01-30',
        durasi_rusak_hari: 3,
        status_maintenance: 'Belum Ditangani',
    },
    {
        id: 4,
        nama_aset: 'AC Daikin 2PK',
        kategori: 'Elektronik',
        lokasi: 'Ruang Kelas 7A',
        kondisi_terakhir: 'Butuh Maintenance',
        tanggal_update: '2026-01-27',
        durasi_rusak_hari: 6,
        status_maintenance: 'Dalam Perbaikan',
    },
    {
        id: 5,
        nama_aset: 'Speaker TOA ZS-202',
        kategori: 'Audio',
        lokasi: 'Aula',
        kondisi_terakhir: 'Rusak Berat',
        tanggal_update: '2026-01-26',
        durasi_rusak_hari: 7,
        status_maintenance: 'Belum Ditangani',
    },
];

// Top 10 Most Damaged Assets
export const mockTopDamagedAssets: TopDamagedAsset[] = [
    {
        ranking: 1,
        nama_aset: 'Proyektor Epson EB-X41',
        kategori: 'Multimedia',
        jumlah_kerusakan: 12,
        kerusakan_terakhir: '2026-01-28',
        status_saat_ini: 'Rusak Berat',
    },
    {
        ranking: 2,
        nama_aset: 'Laptop Lenovo ThinkPad',
        kategori: 'Komputer',
        jumlah_kerusakan: 9,
        kerusakan_terakhir: '2026-01-25',
        status_saat_ini: 'Rusak Berat',
    },
    {
        ranking: 3,
        nama_aset: 'Printer Canon IP2770',
        kategori: 'Printer',
        jumlah_kerusakan: 8,
        kerusakan_terakhir: '2026-01-30',
        status_saat_ini: 'Butuh Maintenance',
    },
    {
        ranking: 4,
        nama_aset: 'Mouse Logitech M185',
        kategori: 'Aksesoris',
        jumlah_kerusakan: 7,
        kerusakan_terakhir: '2026-01-20',
        status_saat_ini: 'Baik',
    },
    {
        ranking: 5,
        nama_aset: 'Keyboard Wireless',
        kategori: 'Aksesoris',
        jumlah_kerusakan: 6,
        kerusakan_terakhir: '2026-01-15',
        status_saat_ini: 'Baik',
    },
    {
        ranking: 6,
        nama_aset: 'Speaker Aktif',
        kategori: 'Audio',
        jumlah_kerusakan: 5,
        kerusakan_terakhir: '2026-01-18',
        status_saat_ini: 'Butuh Maintenance',
    },
    {
        ranking: 7,
        nama_aset: 'Kabel HDMI 5m',
        kategori: 'Aksesoris',
        jumlah_kerusakan: 5,
        kerusakan_terakhir: '2026-01-22',
        status_saat_ini: 'Baik',
    },
    {
        ranking: 8,
        nama_aset: 'Microphone Wireless',
        kategori: 'Audio',
        jumlah_kerusakan: 4,
        kerusakan_terakhir: '2026-01-12',
        status_saat_ini: 'Baik',
    },
    {
        ranking: 9,
        nama_aset: 'Webcam Logitech C920',
        kategori: 'Multimedia',
        jumlah_kerusakan: 3,
        kerusakan_terakhir: '2026-01-10',
        status_saat_ini: 'Baik',
    },
    {
        ranking: 10,
        nama_aset: 'Extension Cable 10m',
        kategori: 'Aksesoris',
        jumlah_kerusakan: 3,
        kerusakan_terakhir: '2026-01-08',
        status_saat_ini: 'Baik',
    },
];

// Lost Assets
export const mockLostAssets: LostAsset[] = [
    {
        id: 1,
        nama_aset: 'Laptop Asus X441',
        kategori: 'Komputer',
        lokasi_terakhir: 'Lab RPL',
        tanggal_hilang: '2025-12-15',
        peminjam_terakhir: 'Ahmad Rizki (XII RPL 1)',
        nomor_peminjaman: 'PJM-2025-1215-001',
        status_tindak_lanjut: 'Dalam Investigasi',
    },
    {
        id: 2,
        nama_aset: 'Kamera Canon EOS 700D',
        kategori: 'Multimedia',
        lokasi_terakhir: 'Ruang OSIS',
        tanggal_hilang: '2025-11-20',
        peminjam_terakhir: 'Siti Nurhaliza (XI MM)',
        nomor_peminjaman: 'PJM-2025-1120-003',
        status_tindak_lanjut: 'Diganti',
    },
    {
        id: 3,
        nama_aset: 'Tripod Excell Promoss',
        kategori: 'Aksesoris',
        lokasi_terakhir: 'Aula',
        tanggal_hilang: '2025-10-10',
        peminjam_terakhir: 'Budi Santoso (Guru)',
        nomor_peminjaman: 'PJM-2025-1010-007',
        status_tindak_lanjut: 'Ditemukan',
    },
];

// Maintenance Timeline (for specific asset)
export const mockMaintenanceTimeline: MaintenanceEvent[] = [
    {
        id: 1,
        tanggal: '2026-01-28',
        jenis: 'Rusak Berat',
        catatan: 'Lampu proyektor mati total, tidak ada display',
        petugas: 'Teknisi IT - Andi',
    },
    {
        id: 2,
        tanggal: '2026-01-15',
        jenis: 'Maintenance',
        catatan: 'Pembersihan filter dan pengecekan rutin',
        petugas: 'Teknisi IT - Andi',
    },
    {
        id: 3,
        tanggal: '2025-12-20',
        jenis: 'Rusak Ringan',
        catatan: 'Display berbintik-bintik, perlu cleaning lens',
        petugas: 'Teknisi IT - Budi',
    },
    {
        id: 4,
        tanggal: '2025-11-10',
        jenis: 'Diperbaiki',
        catatan: 'Ganti fan cooling yang rusak',
        petugas: 'Service Center Epson',
    },
    {
        id: 5,
        tanggal: '2025-11-05',
        jenis: 'Rusak Berat',
        catatan: 'Overheat, fan tidak berputar',
        petugas: 'Teknisi IT - Andi',
    },
];

// Asset Recommendations
export const mockAssetRecommendations: AssetRecommendation[] = [
    {
        id: 1,
        nama_aset: 'Proyektor Epson EB-X41',
        kategori: 'Multimedia',
        frekuensi_rusak: 12,
        kondisi_terakhir: 'Rusak Berat',
        rekomendasi: 'Ganti Unit',
        alasan: 'Frekuensi kerusakan sangat tinggi (12x dalam 1 tahun), biaya maintenance melebihi harga baru',
    },
    {
        id: 2,
        nama_aset: 'Printer Canon IP2770',
        kategori: 'Printer',
        frekuensi_rusak: 8,
        kondisi_terakhir: 'Butuh Maintenance',
        rekomendasi: 'Maintenance Rutin',
        alasan: 'Umur pemakaian 7 tahun, perlu maintenance preventif setiap 3 bulan',
    },
    {
        id: 3,
        nama_aset: 'Laptop Lenovo ThinkPad',
        kategori: 'Komputer',
        frekuensi_rusak: 9,
        kondisi_terakhir: 'Rusak Berat',
        rekomendasi: 'Tambah Stok',
        alasan: 'Stok tersedia hanya 1 unit, kebutuhan tinggi di lab multimedia',
    },
    {
        id: 4,
        nama_aset: 'AC Daikin 2PK',
        kategori: 'Elektronik',
        frekuensi_rusak: 3,
        kondisi_terakhir: 'Butuh Maintenance',
        rekomendasi: 'Monitor',
        alasan: 'Pola kerusakan masih dalam batas wajar, lakukan monitoring berkala',
    },
];

// Condition Distribution (Pie Chart)
export const mockConditionDistribution: ConditionDistribution[] = [
    { name: 'Baik', value: 1130, color: '#10b981' },
    { name: 'Butuh Maintenance', value: 45, color: '#f59e0b' },
    { name: 'Rusak Berat', value: 23, color: '#ef4444' },
    { name: 'Hilang', value: 6, color: '#6b7280' },
];

// Damage by Category (Bar Chart)
export const mockDamageByCategory: DamageByCategoryData[] = [
    { kategori: 'Multimedia', jumlah: 18 },
    { kategori: 'Komputer', jumlah: 15 },
    { kategori: 'Printer', jumlah: 12 },
    { kategori: 'Audio', jumlah: 8 },
    { kategori: 'Aksesoris', jumlah: 10 },
    { kategori: 'Elektronik', jumlah: 5 },
];

// Monthly Damage Trend (Line Chart)
export const mockMonthlyDamageTrend: MonthlyDamageTrend[] = [
    { bulan: 'Jul', jumlah_rusak: 8 },
    { bulan: 'Aug', jumlah_rusak: 12 },
    { bulan: 'Sep', jumlah_rusak: 6 },
    { bulan: 'Oct', jumlah_rusak: 15 },
    { bulan: 'Nov', jumlah_rusak: 9 },
    { bulan: 'Dec', jumlah_rusak: 11 },
    { bulan: 'Jan', jumlah_rusak: 7 },
];
