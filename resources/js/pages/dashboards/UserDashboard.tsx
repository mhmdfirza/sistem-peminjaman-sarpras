import { Head, Link, router } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowUpRight,
    CheckCircle2,
    Clock,
    Package,
    Plus,
    Search,
    Filter,
} from 'lucide-react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import CountdownCard from '@/components/dashboard/countdown-card';
import { type BreadcrumbItem, type User } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

interface DashboardProps {
    stats: {
        active: number;
        pending: number;
        complaints: number;
        completed: number;
    };
    activeLoans: Array<{
        id: number;
        sarpras: {
            nama: string;
            merk: string;
        };
        tgl_pinjam: string;
        tgl_kembali_rencana: string;
        extension_status: string;
        is_overdue: boolean;
        days_remaining: number;
    }>;
    featuredItems: Array<{
        id: number;
        nama: string;
        merk: string;
        image: string | null;
        category: string;
    }>;
    overdueCount: number;
    user: User;
}

export default function UserDashboard({ stats, activeLoans, featuredItems, overdueCount, user }: DashboardProps) {

    const requestExtension = (id: number) => {
        if (!confirm('Ajukan perpanjangan peminjaman selama 3 hari?')) return;
        router.post(route('peminjaman.extend', id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex flex-1 flex-col gap-6 p-4 pt-0">

                {/* Welcome Banner */}
                <div className="relative overflow-hidden rounded-xl bg-slate-900 p-6 text-white shadow-lg dark:bg-slate-800">
                    <div className="relative z-10">
                        <h2 className="text-2xl font-bold">Halo, {user.name}!</h2>
                        <p className="mt-2 text-slate-300">
                            Selamat datang kembali. Anda memiliki {stats.active} barang yang sedang dipinjam.
                        </p>
                        <div className="mt-6 flex gap-3">
                            <Link href={route('peminjaman.create')} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
                                <Plus className="h-4 w-4" />
                                Peminjaman Baru
                            </Link>
                            <Link href={route('pengaduan.index')} className="inline-flex items-center gap-2 rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-600 transition-colors">
                                <AlertCircle className="h-4 w-4" />
                                Lapor Kerusakan
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Overdue Alert */}
                {overdueCount > 0 && (
                    <div className="rounded-lg border-l-4 border-red-500 bg-red-50 p-4 dark:bg-red-900/20">
                        <div className="flex">
                            <AlertCircle className="h-5 w-5 text-red-500" />
                            <div className="ml-3">
                                <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
                                    Perhatian: Ada {overdueCount} barang yang terlambat dikembalikan!
                                </h3>
                                <div className="mt-2 text-sm text-red-700 dark:text-red-300">
                                    <p>Segera kembalikan barang tersebut untuk menghindari denda.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Countdown Timer for Nearest Return */}
                {(() => {
                    const nearestLoan = activeLoans
                        .filter((loan) => !loan.is_overdue && loan.days_remaining >= 0)
                        .sort((a, b) => new Date(a.tgl_kembali_rencana).getTime() - new Date(b.tgl_kembali_rencana).getTime())[0];

                    if (!nearestLoan) return null;

                    return (
                        <div className="mb-2">
                            <CountdownCard
                                targetDate={nearestLoan.tgl_kembali_rencana}
                                itemName={nearestLoan.sarpras.nama}
                                itemMerk={nearestLoan.sarpras.merk}
                            />
                        </div>
                    );
                })()}

                {/* Status Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Peminjaman Aktif</CardTitle>
                            <Package className="h-4 w-4 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.active}</div>
                            <p className="text-xs text-muted-foreground">Sedang dibawa</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Menunggu Persetujuan</CardTitle>
                            <Clock className="h-4 w-4 text-orange-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.pending}</div>
                            <p className="text-xs text-muted-foreground">Dalam proses</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Laporan Saya</CardTitle>
                            <AlertCircle className="h-4 w-4 text-red-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.complaints}</div>
                            <p className="text-xs text-muted-foreground">Kerusakan dilaporkan</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Riwayat Selesai</CardTitle>
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.completed}</div>
                            <p className="text-xs text-muted-foreground">Total peminjaman</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    {/* Catalog Section */}
                    <div className="md:col-span-2 space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Barang Tersedia</h3>
                            <Button variant="ghost" className="h-8 text-blue-600 hover:text-blue-700" asChild>
                                {/* Note: Ideally this links to a full catalog page, linking to create loan for now or a catalog route if it existed */}
                                <Link href="#">
                                    Lihat Semua <ArrowUpRight className="ml-1 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            {featuredItems.length > 0 ? (
                                featuredItems.map((item) => (
                                    <div key={item.id} className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-blue-500 hover:shadow-md dark:border-slate-700 dark:bg-slate-900">
                                        <div className="flex items-start gap-4">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-2xl dark:bg-slate-800">
                                                📦
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-medium text-slate-900 truncate dark:text-white" title={item.nama}>
                                                    {item.nama}
                                                </h4>
                                                <p className="text-xs text-slate-500 truncate">{item.merk}</p>
                                                <Badge variant="secondary" className="mt-2 text-[10px] font-normal">
                                                    {item.category}
                                                </Badge>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="col-span-2 p-8 text-center border rounded-xl border-dashed">
                                    <p className="text-slate-500">Tidak ada barang yang tersedia saat ini.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Active Loans Sidebar */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Peminjaman Aktif</h3>
                        <Card className="overflow-hidden">
                            <CardContent className="p-0">
                                {activeLoans.length === 0 ? (
                                    <div className="p-8 text-center text-sm text-slate-500">
                                        Tidak ada peminjaman aktif.
                                    </div>
                                ) : (
                                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                        {activeLoans.map((loan) => (
                                            <div key={loan.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                                <div className="mb-2">
                                                    <div className="flex justify-between items-start">
                                                        <p className="text-sm font-medium text-slate-900 dark:text-slate-100 line-clamp-1" title={loan.sarpras.nama}>
                                                            {loan.sarpras.nama}
                                                        </p>
                                                        {loan.is_overdue && (
                                                            <span className="flex h-2 w-2 rounded-full bg-red-500" title="Terlambat" />
                                                        )}
                                                    </div>
                                                    <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                                                        <span>Kembali: {new Date(loan.tgl_kembali_rencana).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}</span>
                                                        <span className={loan.days_remaining < 0 ? 'text-red-500 font-medium' : 'text-slate-500'}>
                                                            {loan.days_remaining < 0
                                                                ? `${Math.abs(loan.days_remaining)} hari telat`
                                                                : `${loan.days_remaining} hari sisa`}
                                                        </span>
                                                    </div>
                                                </div>

                                                {loan.extension_status === 'pending' ? (
                                                    <div className="mt-2 w-full rounded bg-orange-50 px-2 py-1 text-center text-xs font-medium text-orange-600 dark:bg-orange-900/20 dark:text-orange-400">
                                                        Menunggu Persetujuan
                                                    </div>
                                                ) : (
                                                    !loan.is_overdue && loan.days_remaining <= 3 && (
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            className="mt-2 w-full h-7 text-xs"
                                                            onClick={() => requestExtension(loan.id)}
                                                        >
                                                            Ajukan Perpanjangan
                                                        </Button>
                                                    )
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
