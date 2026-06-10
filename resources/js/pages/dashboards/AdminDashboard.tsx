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
    RefreshCw,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import axios from 'axios';

import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { type BreadcrumbItem } from '@/types';
import {
    AssetHealthPieChart,
    BorrowingTrendLineChart,
    TopBorrowedAssetsBarChart,
} from '@/components/dashboard/analytics-charts';
import { Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard Admin',
        href: '/dashboard',
    },
];

interface DashboardStats {
    general: {
        total_items: number;
        available: number;
        on_loan: number;
        damaged: number;
        active_percent: number;
    };
    by_category: {
        name: string;
        count: number;
    }[];
    by_condition: {
        baik: number;
        rusak_ringan: number;
        rusak_berat: number;
    };
    loans: {
        total: number;
        active_now: number;
        by_status: Record<string, number>;
        trend: {
            new_date: string;
            count: number;
        }[];
    };
    top_items: {
        name: string;
        count: number;
    }[];
    recent_complaints: {
        title: string;
        time: string;
        user: string;
        status: string;
    }[];
}

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchStats = async () => {
        
        try {
            const response = await axios.get('/admin/api/dashboard/statistik');
            setStats(response.data);
            setError(null);
        } catch (err) {
            console.error('Failed to fetch dashboard stats', err);
            console.error('Error details:', err instanceof Error ? err.message : err);
            setError('Gagal memuat data statistik. Silakan refresh halaman.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();

        // Polling every 30 seconds
        const interval = setInterval(fetchStats, 30000);
        return () => clearInterval(interval);
    }, []);

    // Helper to format pie chart data
    const getConditionData = () => {
        if (!stats) return [];
        return [
            { name: 'Baik', value: stats.by_condition.baik, color: '#22c55e' },
            { name: 'Rusak Ringan', value: stats.by_condition.rusak_ringan, color: '#f59e0b' },
            { name: 'Rusak Berat', value: stats.by_condition.rusak_berat, color: '#ef4444' },
        ].filter(item => item.value > 0);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin Dashboard" />
            <div className="flex flex-1 flex-col gap-6 p-4 pt-0">
                {/* Page Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                            Dashboard Admin
                        </h1>
                        <p className="mt-2 text-muted-foreground">
                            Statistik & Monitoring Sarpras Real-time
                        </p>
                    </div>
                    <button
                        onClick={() => { setLoading(true); fetchStats(); }}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                        <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                        Refresh
                    </button>
                </div>

                {loading && !stats ? (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="h-32 bg-slate-100 animate-pulse rounded-xl" />
                        ))}
                    </div>
                ) : error ? (
                    <div className="p-4 bg-red-50 text-red-600 rounded-lg border border-red-200">
                        {error}
                    </div>
                ) : stats && (
                    <>
                        {/* KPI Cards */}
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">Total Aset</CardTitle>
                                    <Package className="h-4 w-4 text-muted-foreground" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">{stats.general.total_items}</div>
                                    <div className="text-xs text-muted-foreground mt-1">
                                        {stats.general.available} Tersedia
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
                                        {stats.by_condition.baik}
                                    </div>
                                    <div className="text-xs text-muted-foreground mt-1">
                                        {(stats.general.total_items > 0
                                            ? (stats.by_condition.baik / stats.general.total_items * 100).toFixed(1)
                                            : 0)}% dari total aset
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                    <CardTitle className="text-sm font-medium">
                                        Barang Rusak
                                    </CardTitle>
                                    <AlertTriangle className="h-4 w-4 text-red-500" />
                                </CardHeader>
                                <CardContent>
                                    <div className="text-2xl font-bold">
                                        {stats.general.damaged}
                                    </div>
                                    <div className="text-xs text-muted-foreground mt-1">
                                        {stats.by_condition.rusak_berat} Rusak Berat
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
                                        {stats.loans.active_now}
                                    </div>
                                    <div className="text-xs text-muted-foreground mt-1">
                                        {stats.loans.total} Total Histori
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Visual Analytics Charts */}
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                            <Card className="col-span-4">
                                <CardHeader>
                                    <CardTitle>Distribusi Kondisi & Tren Peminjaman</CardTitle>
                                    <CardDescription>
                                        Kondisi aset saat ini dan tren peminjaman 12 bulan terakhir
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div>
                                            <h4 className="mb-2 text-sm font-medium text-slate-700">
                                                Distribusi Kondisi
                                            </h4>
                                            <AssetHealthPieChart data={getConditionData()} />
                                        </div>
                                        <div>
                                            <h4 className="mb-2 text-sm font-medium text-slate-700">
                                                Tren Peminjaman
                                            </h4>
                                            <BorrowingTrendLineChart data={stats.loans.trend} />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="col-span-3">
                                <CardHeader>
                                    <CardTitle>Top 5 Barang Paling Sering Dipinjam</CardTitle>
                                    <CardDescription>
                                        Aset dengan frekuensi peminjaman tertinggi
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <TopBorrowedAssetsBarChart data={stats.top_items} />
                                </CardContent>
                            </Card>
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
                                            href="/pengaduan"
                                            className="text-sm font-medium text-blue-600 hover:underline"
                                        >
                                            Lihat Semua
                                        </Link>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {stats.recent_complaints.length > 0 ? (
                                            stats.recent_complaints.map((item, i) => (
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
                                                        <span className={`px-2 py-1 rounded-full text-xs ${
                                                            item.status === 'open' || item.status === 'waiting' ? 'bg-blue-100 text-blue-700' :
                                                            item.status === 'in_progress' ? 'bg-orange-100 text-orange-700' :
                                                            item.status === 'resolved' || item.status === 'closed' ? 'bg-green-100 text-green-700' :
                                                                'bg-gray-100 text-gray-700'
                                                            }`}>
                                                            {item.status === 'open' ? 'Baru' :
                                                             item.status === 'waiting' ? 'Menunggu' :
                                                             item.status === 'in_progress' ? 'Diproses' :
                                                             item.status === 'resolved' ? 'Selesai' :
                                                             item.status === 'closed' ? 'Tertutup' :
                                                             item.status}
                                                        </span>
                                                    </div>
                                                </div>
                                            ))
                                        ) : (
                                            <div className="text-sm text-muted-foreground text-center py-4">
                                                Belum ada pengaduan terbaru
                                            </div>
                                        )}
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
                                        <h3 className="text-sm font-medium">Peminjaman</h3>
                                        <p className="text-xs text-muted-foreground">
                                            Kelola peminjaman
                                        </p>
                                    </div>
                                </Link>

                                <Link
                                    href="/laporan/kondisi-barang"
                                    className="flex items-center gap-4 rounded-lg border border-dashed border-slate-300 p-4 transition-all hover:border-green-400 hover:bg-slate-50"
                                >
                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                                        <Activity className="h-5 w-5 text-green-600" />
                                    </div>
                                    <div className="text-left">
                                        <h3 className="text-sm font-medium">Laporan Kondisi</h3>
                                        <p className="text-xs text-muted-foreground">Lihat kondisi aset</p>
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
                    </>
                )}
            </div>
        </AppLayout>
    );
}
