// Mock Analytics Data for Admin Dashboard
// This file contains simulated data for charts, predictions, and recommendations

export interface KPIData {
    totalAssets: number;
    totalAssetsTrend: 'up' | 'down';
    totalAssetsTrendValue: string;
    assetConditionPercent: number;
    assetConditionTrend: 'up' | 'down';
    assetConditionTrendValue: string;
    maintenanceNeeded: number;
    maintenanceNeededTrend: 'up' | 'down';
    maintenanceNeededTrendValue: string;
    activeBorrowings: number;
    activeBorrowingsTrend: 'up' | 'down';
    activeBorrowingsTrendValue: string;
}

export interface AssetHealthItem {
    name: string;
    value: number;
    color: string;
}

export interface MaintenanceCostItem {
    month: string;
    biaya: number;
}

export interface DamagedAssetItem {
    nama: string;
    jumlah_rusak: number;
}

export interface FailurePrediction {
    id: number;
    nama_alat: string;
    lokasi: string;
    riwayat_kerusakan: number;
    risk_level: 'Low' | 'Medium' | 'High';
    estimasi_hari: number;
}

export interface MaintenanceRecommendation {
    id: number;
    nama_alat: string;
    tanggal_disarankan: string;
    alasan: string;
}

export interface DemandForecastItem {
    bulan: string;
    prediksi: number;
}

export interface SmartRecommendation {
    id: number;
    type: 'warning' | 'info' | 'alert';
    icon: 'AlertTriangle' | 'Info' | 'Package' | 'Clock';
    message: string;
    action: string;
    priority: 'high' | 'medium' | 'low';
}

// KPI Summary Data
export const mockKPIData: KPIData = {
    totalAssets: 1204,
    totalAssetsTrend: 'up',
    totalAssetsTrendValue: '+12 bulan ini',
    assetConditionPercent: 94,
    assetConditionTrend: 'up',
    assetConditionTrendValue: '+2% dari bulan lalu',
    maintenanceNeeded: 18,
    maintenanceNeededTrend: 'down',
    maintenanceNeededTrendValue: '-5 dari minggu lalu',
    activeBorrowings: 24,
    activeBorrowingsTrend: 'up',
    activeBorrowingsTrendValue: '4 terlambat',
};

// Asset Health Distribution (Pie Chart Data)
export const mockAssetHealthData: AssetHealthItem[] = [
    { name: 'Baik', value: 1130, color: '#10b981' }, // green-500
    { name: 'Cacat', value: 45, color: '#f59e0b' }, // amber-500
    { name: 'Rusak', value: 23, color: '#ef4444' }, // red-500
    { name: 'Hilang', value: 6, color: '#6b7280' }, // gray-500
];

// Maintenance Cost Trend (Line Chart Data)
export const mockMaintenanceCostData: MaintenanceCostItem[] = [
    { month: 'Jan', biaya: 2400000 },
    { month: 'Feb', biaya: 1800000 },
    { month: 'Mar', biaya: 2100000 },
    { month: 'Apr', biaya: 2800000 },
    { month: 'May', biaya: 2200000 },
    { month: 'Jun', biaya: 2500000 },
    { month: 'Jul', biaya: 3100000 },
    { month: 'Aug', biaya: 2600000 },
    { month: 'Sep', biaya: 2900000 },
    { month: 'Oct', biaya: 3300000 },
    { month: 'Nov', biaya: 2700000 },
    { month: 'Dec', biaya: 3000000 },
];

// Top Damaged Assets (Bar Chart Data)
export const mockTopDamagedAssets: DamagedAssetItem[] = [
    { nama: 'Proyektor Epson EB-X41', jumlah_rusak: 12 },
    { nama: 'Laptop Lenovo ThinkPad', jumlah_rusak: 9 },
    { nama: 'Printer Canon IP2770', jumlah_rusak: 8 },
    { nama: 'Mouse Logitech', jumlah_rusak: 7 },
    { nama: 'Keyboard Wireless', jumlah_rusak: 6 },
    { nama: 'Speaker Aktif', jumlah_rusak: 5 },
    { nama: 'Kabel HDMI', jumlah_rusak: 5 },
    { nama: 'Microphone Wireless', jumlah_rusak: 4 },
    { nama: 'Webcam Logitech C920', jumlah_rusak: 3 },
    { nama: 'Extension Cable', jumlah_rusak: 3 },
];

// Predictive Failure Rate
export const mockFailurePredictions: FailurePrediction[] = [
    {
        id: 1,
        nama_alat: 'Proyektor Epson X123',
        lokasi: 'Lab Komputer 1',
        riwayat_kerusakan: 5,
        risk_level: 'High',
        estimasi_hari: 30,
    },
    {
        id: 2,
        nama_alat: 'Laptop Asus ROG',
        lokasi: 'Ruang Multimedia',
        riwayat_kerusakan: 3,
        risk_level: 'Medium',
        estimasi_hari: 60,
    },
    {
        id: 3,
        nama_alat: 'Printer HP LaserJet',
        lokasi: 'Kantor Admin',
        riwayat_kerusakan: 4,
        risk_level: 'High',
        estimasi_hari: 45,
    },
    {
        id: 4,
        nama_alat: 'Speaker TOA',
        lokasi: 'Aula',
        riwayat_kerusakan: 2,
        risk_level: 'Low',
        estimasi_hari: 120,
    },
    {
        id: 5,
        nama_alat: 'AC Daikin 2PK',
        lokasi: 'Ruang Kelas 7A',
        riwayat_kerusakan: 3,
        risk_level: 'Medium',
        estimasi_hari: 75,
    },
];

// Maintenance Schedule Recommendations
export const mockMaintenanceSchedule: MaintenanceRecommendation[] = [
    {
        id: 1,
        nama_alat: 'Proyektor Epson X123',
        tanggal_disarankan: '2026-02-15',
        alasan: 'Frekuensi rusak tinggi (5x dalam 6 bulan)',
    },
    {
        id: 2,
        nama_alat: 'Printer Canon IP2770',
        tanggal_disarankan: '2026-02-20',
        alasan: 'Umur pemakaian 7 tahun, maintenance preventif',
    },
    {
        id: 3,
        nama_alat: 'AC Daikin 2PK',
        tanggal_disarankan: '2026-03-01',
        alasan: 'Jadwal rutin maintenance 3 bulanan',
    },
    {
        id: 4,
        nama_alat: 'Laptop Lenovo ThinkPad',
        tanggal_disarankan: '2026-03-10',
        alasan: 'Pemakaian intensif, pembersihan & upgrade RAM',
    },
];

// Demand Forecast (Borrowing Prediction)
export const mockDemandForecast: DemandForecastItem[] = [
    { bulan: 'Feb 2026', prediksi: 45 },
    { bulan: 'Mar 2026', prediksi: 52 },
    { bulan: 'Apr 2026', prediksi: 48 },
    { bulan: 'Mei 2026', prediksi: 55 },
    { bulan: 'Jun 2026', prediksi: 60 },
];

// Smart Recommendations
export const mockSmartRecommendations: SmartRecommendation[] = [
    {
        id: 1,
        type: 'warning',
        icon: 'AlertTriangle',
        message: 'Proyektor Epson X123 berisiko rusak dalam 30 hari. Disarankan maintenance sekarang.',
        action: 'Maintenance',
        priority: 'high',
    },
    {
        id: 2,
        type: 'alert',
        icon: 'Package',
        message: 'Stok Laptop Lenovo tinggal 1 unit tersedia. Rencanakan pengadaan segera.',
        action: 'Procurement',
        priority: 'high',
    },
    {
        id: 3,
        type: 'info',
        icon: 'Clock',
        message: 'Printer Canon IP2770 berumur 7 tahun. Pertimbangkan penggantian dalam 1-2 tahun.',
        action: 'Monitoring',
        priority: 'medium',
    },
    {
        id: 4,
        type: 'warning',
        icon: 'AlertTriangle',
        message: '4 peminjaman terlambat pengembalian. Perlu tindak lanjut ke peminjam.',
        action: 'Monitoring',
        priority: 'high',
    },
    {
        id: 5,
        type: 'info',
        icon: 'Info',
        message: 'Prediksi peminjaman Maret akan naik 15%. Pastikan stok alat mencukupi.',
        action: 'Planning',
        priority: 'medium',
    },
];
