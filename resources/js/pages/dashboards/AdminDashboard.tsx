import { Head } from '@inertiajs/react';
import {
    Activity,
    AlertTriangle,
    Archive,
    ArrowUpRight,
    CheckCircle2,
    Clock,
    Package,
    TrendingDown,
    TrendingUp,
    Users,
} from 'lucide-react';

import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { type BreadcrumbItem } from '@/types';
import {
    AssetHealthPieChart,
    MaintenanceTrendLineChart,
    TopDamagedAssetsBarChart,
} from '@/components/dashboard/analytics-charts';
import {
    DemandForecastCard,
    FailureRateCard,
    MaintenanceScheduleCard,
} from '@/components/dashboard/predictive-cards';
import { RecommendationPanel } from '@/components/dashboard/recommendation-panel';
import {
    mockAssetHealthData,
    mockDemandForecast,
    mockFailurePredictions,
    mockKPIData,
    mockMaintenanceCostData,
    mockMaintenanceSchedule,
    mockSmartRecommendations,
    mockTopDamagedAssets,
} from '@/lib/mock-analytics-data';
import { Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard Admin',
        href: '/dashboard',
    },
];

export default function AdminDashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin Dashboard" />
            <div className="flex flex-1 flex-col gap-6 p-4 pt-0">
                {/* Page Header */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                        Dashboard Admin
                    </h1>
                    <p className="mt-2 text-muted-foreground">
                        Insight berbasis data untuk pengambilan keputusan sarpras
                    </p>
                </div>

                {/* Executive KPI Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Aset</CardTitle>
                            <Package className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{mockKPIData.totalAssets}</div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                {mockKPIData.totalAssetsTrend === 'up' ? (
                                    <TrendingUp className="h-3 w-3 text-green-600" />
                                ) : (
                                    <TrendingDown className="h-3 w-3 text-red-600" />
                                )}
                                <span>{mockKPIData.totalAssetsTrendValue}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Kondisi Baik</CardTitle>
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {mockKPIData.assetConditionPercent}%
                            </div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                {mockKPIData.assetConditionTrend === 'up' ? (
                                    <TrendingUp className="h-3 w-3 text-green-600" />
                                ) : (
                                    <TrendingDown className="h-3 w-3 text-red-600" />
                                )}
                                <span>{mockKPIData.assetConditionTrendValue}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Butuh Maintenance
                            </CardTitle>
                            <Activity className="h-4 w-4 text-orange-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {mockKPIData.maintenanceNeeded}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                {mockKPIData.maintenanceNeededTrend === 'up' ? (
                                    <TrendingUp className="h-3 w-3 text-green-600" />
                                ) : (
                                    <TrendingDown className="h-3 w-3 text-red-600" />
                                )}
                                <span>{mockKPIData.maintenanceNeededTrendValue}</span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                Peminjaman Aktif
                            </CardTitle>
                            <Clock className="h-4 w-4 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">
                                {mockKPIData.activeBorrowings}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <AlertTriangle className="h-3 w-3 text-orange-600" />
                                <span>{mockKPIData.activeBorrowingsTrendValue}</span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Visual Analytics Charts */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    <Card className="col-span-4">
                        <CardHeader>
                            <CardTitle>Distribusi Kesehatan Aset & Tren Biaya</CardTitle>
                            <CardDescription>
                                Kondisi aset dan biaya maintenance 12 bulan terakhir
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <h4 className="mb-2 text-sm font-medium text-slate-700">
                                        Distribusi Kondisi
                                    </h4>
                                    <AssetHealthPieChart data={mockAssetHealthData} />
                                </div>
                                <div>
                                    <h4 className="mb-2 text-sm font-medium text-slate-700">
                                        Tren Biaya Maintenance
                                    </h4>
                                    <MaintenanceTrendLineChart data={mockMaintenanceCostData} />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="col-span-3">
                        <CardHeader>
                            <CardTitle>Top 10 Barang Sering Rusak</CardTitle>
                            <CardDescription>
                                Alat yang paling sering mengalami kerusakan
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <TopDamagedAssetsBarChart data={mockTopDamagedAssets} />
                        </CardContent>
                    </Card>
                </div>

                {/* Predictive Analytics Section */}
                <div>
                    <h2 className="mb-4 text-xl font-semibold text-slate-900">
                        Predictive Analytics
                    </h2>
                    <div className="grid gap-4 md:grid-cols-3">
                        <FailureRateCard data={mockFailurePredictions} />
                        <MaintenanceScheduleCard data={mockMaintenanceSchedule} />
                        <DemandForecastCard data={mockDemandForecast} />
                    </div>
                </div>

                {/* Smart Recommendations */}
                <div>
                    <h2 className="mb-4 text-xl font-semibold text-slate-900">
                        Prescriptive Recommendations
                    </h2>
                    <RecommendationPanel recommendations={mockSmartRecommendations} />
                </div>

                {/* Recent Activity & Quick Actions */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    <Card className="col-span-3">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle>Pengaduan Terbaru</CardTitle>
                                    <CardDescription>
                                        Laporan kerusakan yang baru masuk
                                    </CardDescription>
                                </div>
                                <Link
                                    href="/laporan"
                                    className="text-sm font-medium text-blue-600 hover:underline"
                                >
                                    Lihat Semua
                                </Link>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {[
                                    {
                                        title: 'LCD Proyektor Redup',
                                        time: '2 jam lalu',
                                        user: 'Ahmad Guru TS',
                                    },
                                    {
                                        title: 'Keyboard Lab 2 Error',
                                        time: '5 jam lalu',
                                        user: 'Siti Siswa',
                                    },
                                    {
                                        title: 'Kabel VGA Putus',
                                        time: '1 hari lalu',
                                        user: 'Budi Teknisi',
                                    },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center">
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium leading-none">
                                                {item.title}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {item.user} • {item.time}
                                            </p>
                                        </div>
                                        <div className="ml-auto font-medium">
                                            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="col-span-4 grid gap-4 md:grid-cols-2">
                        <Link
                            href="/sarpras"
                            className="flex items-center gap-4 rounded-lg border border-dashed border-slate-300 p-4 transition-all hover:border-blue-400 hover:bg-slate-50"
                        >
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                                <Archive className="h-5 w-5 text-blue-600" />
                            </div>
                            <div className="text-left">
                                <h3 className="text-sm font-medium">Tambah Sarpras</h3>
                                <p className="text-xs text-muted-foreground">Input barang baru</p>
                            </div>
                        </Link>

                        <Link
                            href="/peminjaman"
                            className="flex items-center gap-4 rounded-lg border border-dashed border-slate-300 p-4 transition-all hover:border-orange-400 hover:bg-slate-50"
                        >
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100">
                                <Clock className="h-5 w-5 text-orange-600" />
                            </div>
                            <div className="text-left">
                                <h3 className="text-sm font-medium">Approval</h3>
                                <p className="text-xs text-muted-foreground">
                                    3 menunggu persetujuan
                                </p>
                            </div>
                        </Link>

                        <Link
                            href="/sarpras"
                            className="flex items-center gap-4 rounded-lg border border-dashed border-slate-300 p-4 transition-all hover:border-green-400 hover:bg-slate-50"
                        >
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                                <Activity className="h-5 w-5 text-green-600" />
                            </div>
                            <div className="text-left">
                                <h3 className="text-sm font-medium">Cek Kondisi</h3>
                                <p className="text-xs text-muted-foreground">Update status alat</p>
                            </div>
                        </Link>

                        <Link
                            href="/users"
                            className="flex items-center gap-4 rounded-lg border border-dashed border-slate-300 p-4 transition-all hover:border-purple-400 hover:bg-slate-50"
                        >
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100">
                                <Users className="h-5 w-5 text-purple-600" />
                            </div>
                            <div className="text-left">
                                <h3 className="text-sm font-medium">Kelola User</h3>
                                <p className="text-xs text-muted-foreground">Manajemen pengguna</p>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
