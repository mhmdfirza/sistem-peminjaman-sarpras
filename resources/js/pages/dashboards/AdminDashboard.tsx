import { Head } from '@inertiajs/react';
import {
    Activity,
    AlertTriangle,
    Archive,
    ArrowUpRight,
    CheckCircle2,
    Clock,
    Package,
    Users,
} from 'lucide-react';

import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { type BreadcrumbItem } from '@/types';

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
            <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                {/* Summary Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Sarpras</CardTitle>
                            <Package className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">1,204</div>
                            <p className="text-xs text-muted-foreground">
                                +12 item baru bulan ini
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Peminjaman Aktif</CardTitle>
                            <Clock className="h-4 w-4 text-orange-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">24</div>
                            <p className="text-xs text-muted-foreground">
                                4 terlambat pengembalian
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Kondisi Baik</CardTitle>
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">94%</div>
                            <p className="text-xs text-muted-foreground">
                                1,130 item kondisi prima
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pengaduan Masuk</CardTitle>
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">7</div>
                            <p className="text-xs text-muted-foreground">
                                2 butuh penanganan segera
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* Charts Area (Placeholders for now) */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    <Card className="col-span-4">
                        <CardHeader>
                            <CardTitle>Statistik Peminjaman</CardTitle>
                            <CardDescription>
                                Tren peminjaman barang dalam 6 bulan terakhir.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="pl-2">
                            <div className="flex h-[240px] items-end justify-between px-4">
                                {/* Simple CSS Bar Chart Placeholder */}
                                {[45, 60, 30, 80, 50, 75].map((h, i) => (
                                    <div key={i} className="group relative flex w-8 flex-col-reverse gap-2">
                                        <div
                                            className="w-full rounded-t-md bg-slate-900 transition-all group-hover:bg-blue-600 dark:bg-slate-50"
                                            style={{ height: `${h}%` }}
                                        />
                                        <span className="text-center text-xs text-muted-foreground">
                                            {['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="col-span-3">
                        <CardHeader>
                            <CardTitle>Pengaduan Terbaru</CardTitle>
                            <CardDescription>
                                Laporan kerusakan yang baru masuk.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {[
                                    { title: 'LCD Proyektor Redup', time: '2 jam lalu', user: 'Ahmad Guru TS' },
                                    { title: 'Keyboard Lab 2 Error', time: '5 jam lalu', user: 'Siti Siswa' },
                                    { title: 'Kabel VGA Putus', time: '1 hari lalu', user: 'Budi Teknisi' },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center">
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium leading-none">{item.title}</p>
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
                </div>

                {/* Quick Actions */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <button className="flex items-center gap-4 rounded-lg border border-dashed border-slate-300 p-4 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/20">
                            <Archive className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div className="text-left">
                            <h3 className="text-sm font-medium">Tambah Sarpras</h3>
                            <p className="text-xs text-muted-foreground">Input barang baru</p>
                        </div>
                    </button>
                    <button className="flex items-center gap-4 rounded-lg border border-dashed border-slate-300 p-4 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/20">
                            <Clock className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                        </div>
                        <div className="text-left">
                            <h3 className="text-sm font-medium">Approval</h3>
                            <p className="text-xs text-muted-foreground">3 menunggu persetujuan</p>
                        </div>
                    </button>
                    <button className="flex items-center gap-4 rounded-lg border border-dashed border-slate-300 p-4 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/20">
                            <Activity className="h-5 w-5 text-green-600 dark:text-green-400" />
                        </div>
                        <div className="text-left">
                            <h3 className="text-sm font-medium">Cek Kondisi</h3>
                            <p className="text-xs text-muted-foreground">Update status alat</p>
                        </div>
                    </button>
                    <button className="flex items-center gap-4 rounded-lg border border-dashed border-slate-300 p-4 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900/20">
                            <Users className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div className="text-left">
                            <h3 className="text-sm font-medium">Kelola User</h3>
                            <p className="text-xs text-muted-foreground">Manajemen pengguna</p>
                        </div>
                    </button>
                </div>
            </div>
        </AppLayout>
    );
}
