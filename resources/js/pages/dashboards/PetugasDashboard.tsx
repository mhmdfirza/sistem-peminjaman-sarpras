import { Head, Link, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    CheckCircle2,
    ClipboardCheck,
    Clock,
    Package,
    Search,
} from 'lucide-react';

import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard Petugas',
        href: '/dashboard',
    },
];

interface DashboardProps {
    counts: {
        pendingLoans: number;
        returnsToday: number;
        activeComplaints: number;
        damagedItems: number;
    };
    lists: {
        pendingLoans: Array<{
            id: number;
            user: string;
            item: string;
            date: string;
            duration: string;
        }>;
        todaysReturns: Array<{
            id: number;
            user: string;
            item: string;
            status: string;
            color: string;
        }>;
    };
}

export default function PetugasDashboard({ counts, lists }: DashboardProps) {
    // If props are missing (e.g. dev mode hot reload sometimes), provide defaults
    const safeCounts = counts || { pendingLoans: 0, returnsToday: 0, activeComplaints: 0, damagedItems: 0 };
    const safeLists = lists || { pendingLoans: [], todaysReturns: [] };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Petugas Dashboard" />
            <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Peminjaman Pending</CardTitle>
                            <Clock className="h-4 w-4 text-orange-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{safeCounts.pendingLoans}</div>
                            <p className="text-xs text-muted-foreground">
                                Menunggu verifikasi
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pengembalian Hari Ini</CardTitle>
                            <Package className="h-4 w-4 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{safeCounts.returnsToday}</div>
                            <p className="text-xs text-muted-foreground">
                                Jadwal kembali hari ini
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Barang Rusak</CardTitle>
                            <Search className="h-4 w-4 text-purple-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{safeCounts.damagedItems}</div>
                            <p className="text-xs text-muted-foreground">
                                Total barang kondisi tidak baik
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pengaduan Aktif</CardTitle>
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{safeCounts.activeComplaints}</div>
                            <p className="text-xs text-muted-foreground">
                                Laporan kerusakan baru
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Task Focused Section */}
                <div className="grid gap-4 md:grid-cols-2 text-sm">
                    {/* Pending Approvals */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Peminjaman Menunggu Persetujuan</CardTitle>
                            <CardDescription>Daftar peminjaman yang perlu diverifikasi segera.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {safeLists.pendingLoans.length > 0 ? (
                                    safeLists.pendingLoans.map((loan, i) => (
                                        <div key={i} className="flex items-center justify-between border-b border-slate-100 pb-4 last:border-0 last:pb-0 dark:border-slate-800">
                                            <div className="space-y-1">
                                                <p className="font-medium text-slate-900 dark:text-slate-100">{loan.item}</p>
                                                <p className="text-xs text-slate-500">{loan.user} • {loan.duration}</p>
                                                <div className="flex items-center gap-1 text-xs text-slate-400">
                                                    <Clock className="h-3 w-3" />
                                                    Diajukan: {loan.date}
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <Link
                                                    href={`/peminjaman/${loan.id}`}
                                                    className="rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400"
                                                >
                                                    Detail
                                                </Link>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-muted-foreground text-center py-4">Tidak ada peminjaman pending</p>
                                )}
                            </div>
                            <div className="mt-4 text-center">
                                <Link href="/peminjaman" className="text-xs font-medium text-blue-600 hover:underline">
                                    Lihat semua peminjaman
                                </Link>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Returns & Inspections */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Pengembalian & Inspeksi Hari Ini</CardTitle>
                            <CardDescription>Barang yang dijadwalkan kembali hari ini.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {safeLists.todaysReturns.length > 0 ? (
                                    safeLists.todaysReturns.map((ret, i) => (
                                        <div key={i} className="flex items-center justify-between border-b border-slate-100 pb-4 last:border-0 last:pb-0 dark:border-slate-800">
                                            <div className="space-y-1">
                                                <p className="font-medium text-slate-900 dark:text-slate-100">{ret.item}</p>
                                                <p className="text-xs text-slate-500">{ret.user}</p>
                                                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${ret.color}`}>
                                                    {ret.status}
                                                </span>
                                            </div>
                                            <Link
                                                href={`/pengembalian/create`} // Could pre-fill if passing params
                                                className="flex items-center gap-1 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                                            >
                                                <ClipboardCheck className="h-3.5 w-3.5" />
                                                Input
                                            </Link>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-muted-foreground text-center py-4">Tidak ada pengembalian terjadwal hari ini</p>
                                )}
                            </div>
                            <div className="mt-4 text-center">
                                <Link href="/pengembalian" className="text-xs font-medium text-blue-600 hover:underline">
                                    Lihat semua pengembalian
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
