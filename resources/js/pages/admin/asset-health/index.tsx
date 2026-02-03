import { Head } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    AlertTriangle,
    Download,
    FileSpreadsheet,
    FileText,
    Package,
    TrendingDown,
    TrendingUp,
    Wrench,
    X,
} from 'lucide-react';
import {
    ConditionPieChart,
    DamageByCategoryChart,
    MonthlyDamageTrendChart,
} from '@/components/asset-health/asset-health-charts';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { type BreadcrumbItem } from '@/types';
import { router } from '@inertiajs/react';

// Define Props Interface for Laravel data
interface AssetHealthProps {
    summary: {
        totalAssets: number;
        severelyDamaged: number;
        needsMaintenance: number;
        lostAssets: number;
        healthyPercent: number;
    };
    damagedAssets: Array<{
        id: number;
        nama_aset: string;
        kategori: string;
        lokasi: string;
        kondisi_terakhir: string;
        tanggal_update: string;
        durasi_rusak_hari: number;
        status_maintenance: string;
    }>;
    topDamagedAssets: Array<{
        ranking: number;
        nama_aset: string;
        kategori: string;
        jumlah_kerusakan: number;
        kerusakan_terakhir: string;
        status_saat_ini: string;
    }>;
    lostAssets: Array<{
        id: number;
        nama_aset: string;
        kategori: string;
        lokasi_terakhir: string;
        tanggal_hilang: string;
        peminjam_terakhir: string;
        nomor_peminjaman: string;
        status_tindak_lanjut: string;
    }>;
    maintenanceTimeline: any[];
    recommendations: Array<{
        id: number;
        nama_aset: string;
        kategori: string;
        frekuensi_rusak: number;
        kondisi_terakhir: string;
        rekomendasi: string;
        alasan: string;
    }>;
    conditionDistribution: Array<{
        name: string;
        value: number;
        color: string;
    }>;
    damageByCategory: Array<{
        kategori: string;
        jumlah: number;
    }>;
    monthlyDamageTrend: Array<{
        bulan: string;
        jumlah_rusak: number;
    }>;
    filters: {
        start_date?: string;
        end_date?: string;
        location_id?: string;
        kategori?: string;
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Laporan Asset Health', href: '/laporan/asset-health' },
];

export default function AssetHealthReport({
    summary = {
        totalAssets: 0,
        severelyDamaged: 0,
        needsMaintenance: 0,
        lostAssets: 0,
        healthyPercent: 0,
    },
    damagedAssets = [],
    topDamagedAssets = [],
    lostAssets = [],
    recommendations = [],
    conditionDistribution = [],
    damageByCategory = [],
    monthlyDamageTrend = [],
    filters = {},
}: AssetHealthProps) {
    const [startDate, setStartDate] = useState(filters.start_date || '');
    const [endDate, setEndDate] = useState(filters.end_date || '');
    const [locationFilter, setLocationFilter] = useState(filters.location_id || 'all');
    const [categoryFilter, setCategoryFilter] = useState(filters.kategori || 'all');
    const [selectedAssetForTimeline, setSelectedAssetForTimeline] = useState<string | null>(null);

    const applyFilters = () => {
        router.get('/laporan/asset-health', {
            start_date: startDate,
            end_date: endDate,
            location_id: locationFilter,
            kategori: categoryFilter,
        }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const resetFilters = () => {
        setStartDate('');
        setEndDate('');
        setLocationFilter('all');
        setCategoryFilter('all');
        router.get('/laporan/asset-health');
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'Rusak Berat':
                return 'bg-red-100 text-red-700 hover:bg-red-100';
            case 'Butuh Maintenance':
                return 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100';
            case 'Baik':
                return 'bg-green-100 text-green-700 hover:bg-green-100';
            default:
                return '';
        }
    };

    const getMaintenanceStatusBadge = (status: string) => {
        switch (status) {
            case 'Belum Ditangani':
                return 'bg-gray-100 text-gray-700 hover:bg-gray-100';
            case 'Dalam Perbaikan':
                return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
            case 'Selesai':
                return 'bg-green-100 text-green-700 hover:bg-green-100';
            default:
                return '';
        }
    };

    const getRecommendationBadge = (rec: string) => {
        switch (rec) {
            case 'Ganti Unit':
                return 'bg-red-100 text-red-700 hover:bg-red-100';
            case 'Maintenance Rutin':
                return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
            case 'Tambah Stok':
                return 'bg-purple-100 text-purple-700 hover:bg-purple-100';
            case 'Monitor':
                return 'bg-green-100 text-green-700 hover:bg-green-100';
            default:
                return '';
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Laporan Asset Health" />

            <div className="flex flex-1 flex-col gap-6 p-4 pt-0">
                {/* Page Header */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                        Laporan Asset Health
                    </h1>
                    <p className="mt-2 text-muted-foreground">
                        Ringkasan kondisi aset, riwayat kerusakan, dan rekomendasi perawatan
                    </p>
                </div>

                {/* Filter Panel */}
                <Card>
                    <CardHeader>
                        <CardTitle>Filter Laporan</CardTitle>
                        <CardDescription>
                            Pilih kriteria untuk menghasilkan laporan asset health
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
                            <div>
                                <Label>Tanggal Mulai</Label>
                                <Input
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                />
                            </div>
                            <div>
                                <Label>Tanggal Akhir</Label>
                                <Input
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                />
                            </div>
                            <div>
                                <Label>Lokasi</Label>
                                <Select value={locationFilter} onValueChange={setLocationFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih Lokasi" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Lokasi</SelectItem>
                                        <SelectItem value="lab-rpl">Lab RPL</SelectItem>
                                        <SelectItem value="lab-komputer">Lab Komputer 1</SelectItem>
                                        <SelectItem value="multimedia">Ruang Multimedia</SelectItem>
                                        <SelectItem value="perpustakaan">Perpustakaan</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Label>Kategori</Label>
                                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih Kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Kategori</SelectItem>
                                        <SelectItem value="multimedia">Multimedia</SelectItem>
                                        <SelectItem value="komputer">Komputer</SelectItem>
                                        <SelectItem value="printer">Printer</SelectItem>
                                        <SelectItem value="audio">Audio</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-end gap-2">
                                <Button variant="outline" size="sm" className="flex-1">
                                    <FileText className="mr-2 h-4 w-4" />
                                    PDF
                                </Button>
                                <Button variant="outline" size="sm" className="flex-1">
                                    <FileSpreadsheet className="mr-2 h-4 w-4" />
                                    Excel
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-5">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Aset</CardTitle>
                            <Package className="h-4 w-4 text-slate-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {summary.totalAssets}
                            </div>
                            <p className="text-xs text-muted-foreground">Aset terdata</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Rusak Berat</CardTitle>
                            <X className="h-4 w-4 text-red-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-red-600">
                                {summary.severelyDamaged}
                            </div>
                            <p className="text-xs text-muted-foreground">Perlu penanganan</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
                            <Wrench className="h-4 w-4 text-yellow-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-yellow-600">
                                {summary.needsMaintenance}
                            </div>
                            <p className="text-xs text-muted-foreground">Butuh perawatan</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Hilang</CardTitle>
                            <AlertTriangle className="h-4 w-4 text-gray-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-gray-600">
                                {summary.lostAssets}
                            </div>
                            <p className="text-xs text-muted-foreground">Aset hilang</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Kondisi Sehat</CardTitle>
                            <TrendingUp className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-600">
                                {summary.healthyPercent}%
                            </div>
                            <p className="text-xs text-muted-foreground">Dalam kondisi baik</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Damaged Assets & Top 10 */}
                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Aset Bermasalah</CardTitle>
                            <CardDescription>
                                Daftar aset rusak berat dan butuh maintenance
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Nama Aset</TableHead>
                                            <TableHead>Lokasi</TableHead>
                                            <TableHead>Kondisi</TableHead>
                                            <TableHead className="text-right">Durasi</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {damagedAssets.map((asset) => (
                                            <TableRow key={asset.id}>
                                                <TableCell>
                                                    <div>
                                                        <p className="font-medium">
                                                            {asset.nama_aset}
                                                        </p>
                                                        <p className="text-xs text-muted-foreground">
                                                            {asset.kategori}
                                                        </p>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-sm">
                                                    {asset.lokasi}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        className={getStatusBadge(
                                                            asset.kondisi_terakhir,
                                                        )}
                                                    >
                                                        {asset.kondisi_terakhir}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-right font-mono text-sm">
                                                    {asset.durasi_rusak_hari} hari
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Top 10 Alat Sering Rusak</CardTitle>
                            <CardDescription>Aset dengan frekuensi kerusakan tertinggi</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-12">#</TableHead>
                                            <TableHead>Nama Aset</TableHead>
                                            <TableHead className="text-center">Frekuensi</TableHead>
                                            <TableHead>Status</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {topDamagedAssets.slice(0, 6).map((asset) => (
                                            <TableRow key={asset.ranking}>
                                                <TableCell className="font-medium">
                                                    {asset.ranking}
                                                </TableCell>
                                                <TableCell>
                                                    <div>
                                                        <p className="font-medium text-sm">
                                                            {asset.nama_aset}
                                                        </p>
                                                        <p className="text-xs text-muted-foreground">
                                                            {asset.kategori}
                                                        </p>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="text-center font-bold text-red-600">
                                                    {asset.jumlah_kerusakan}x
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        className={getStatusBadge(
                                                            asset.status_saat_ini,
                                                        )}
                                                    >
                                                        {asset.status_saat_ini}
                                                    </Badge>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Lost Assets */}
                <Card>
                    <CardHeader>
                        <CardTitle>Aset Hilang</CardTitle>
                        <CardDescription>Daftar aset yang dilaporkan hilang</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Nama Aset</TableHead>
                                        <TableHead>Lokasi Terakhir</TableHead>
                                        <TableHead>Tanggal Hilang</TableHead>
                                        <TableHead>Peminjam Terakhir</TableHead>
                                        <TableHead>Status Tindak Lanjut</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {lostAssets.map((asset) => (
                                        <TableRow key={asset.id} className="bg-red-50/50">
                                            <TableCell>
                                                <div>
                                                    <p className="font-medium">{asset.nama_aset}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {asset.kategori}
                                                    </p>
                                                </div>
                                            </TableCell>
                                            <TableCell>{asset.lokasi_terakhir}</TableCell>
                                            <TableCell className="font-mono text-sm">
                                                {format(
                                                    new Date(asset.tanggal_hilang),
                                                    'dd MMM yyyy',
                                                    { locale: id },
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                <div>
                                                    <p className="text-sm">
                                                        {asset.peminjam_terakhir}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground font-mono">
                                                        {asset.nomor_peminjaman}
                                                    </p>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline">
                                                    {asset.status_tindak_lanjut}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>

                {/* Recommendations */}
                <Card>
                    <CardHeader>
                        <CardTitle>Rekomendasi Asset Management</CardTitle>
                        <CardDescription>
                            Smart insight berbasis analisis data kondisi aset
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Nama Aset</TableHead>
                                        <TableHead className="text-center">
                                            Frekuensi Rusak
                                        </TableHead>
                                        <TableHead>Kondisi Terakhir</TableHead>
                                        <TableHead>Rekomendasi</TableHead>
                                        <TableHead>Alasan</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {recommendations.map((rec) => (
                                        <TableRow key={rec.id}>
                                            <TableCell>
                                                <div>
                                                    <p className="font-medium">{rec.nama_aset}</p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {rec.kategori}
                                                    </p>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-center font-bold">
                                                {rec.frekuensi_rusak}x
                                            </TableCell>
                                            <TableCell>
                                                <Badge className={getStatusBadge(rec.kondisi_terakhir)}>
                                                    {rec.kondisi_terakhir}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    className={getRecommendationBadge(rec.rekomendasi)}
                                                >
                                                    {rec.rekomendasi}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-sm text-muted-foreground max-w-md">
                                                {rec.alasan}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>

                {/* Visualization Charts */}
                <div>
                    <h2 className="mb-4 text-xl font-semibold text-slate-900">
                        Visualisasi Data
                    </h2>
                    <div className="grid gap-4 md:grid-cols-3">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Distribusi Kondisi Aset</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ConditionPieChart data={conditionDistribution} />
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">
                                    Kerusakan per Kategori
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <DamageByCategoryChart data={damageByCategory} />
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Tren Kerusakan Bulanan</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <MonthlyDamageTrendChart data={monthlyDamageTrend} />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
