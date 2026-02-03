import { Head, Link } from '@inertiajs/react';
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

export default function PetugasDashboard() {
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
                            <div className="text-2xl font-bold">5</div>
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
                            <div className="text-2xl font-bold">8</div>
                            <p className="text-xs text-muted-foreground">
                                Jadwal kembali hari ini
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Perlu Inspeksi</CardTitle>
                            <Search className="h-4 w-4 text-purple-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">3</div>
                            <p className="text-xs text-muted-foreground">
                                Barang dikembalikan rusak
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pengaduan Aktif</CardTitle>
                            <AlertTriangle className="h-4 w-4 text-red-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">2</div>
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
                                {[
                                    {
                                        user: 'Siti Aminah (XII RPL 1)',
                                        item: 'Laptop Lenovo Thinkpad',
                                        date: '26 Jan 2026',
                                        duration: '2 Hari',
                                    },
                                    {
                                        user: 'Budi Santoso (Guru)',
                                        item: 'Proyektor Epson',
                                        date: '26 Jan 2026',
                                        duration: '1 Hari',
                                    },
                                    {
                                        user: 'Rina Wati (XI TKJ 2)',
                                        item: 'Kamera DSLR Canon',
                                        date: '27 Jan 2026',
                                        duration: '3 Hari',
                                    },
                                ].map((loan, i) => (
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
                                            <button className="rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 hover:bg-green-100 dark:bg-green-900/30 dark:text-green-400">
                                                Setujui
                                            </button>
                                            <button className="rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-100 dark:bg-red-900/30 dark:text-red-400">
                                                Tolak
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 text-center">
                                <Link href="/loans/pending" className="text-xs font-medium text-blue-600 hover:underline">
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
                                {[
                                    {
                                        user: 'Doni (X DKV 1)',
                                        item: 'Tripod Kamera',
                                        status: 'On Time',
                                        color: 'bg-green-100 text-green-700',
                                    },
                                    {
                                        user: 'Ahmad (Staff TU)',
                                        item: 'Speaker Portable',
                                        status: 'Terlambat',
                                        color: 'bg-red-100 text-red-700',
                                    },
                                ].map((ret, i) => (
                                    <div key={i} className="flex items-center justify-between border-b border-slate-100 pb-4 last:border-0 last:pb-0 dark:border-slate-800">
                                        <div className="space-y-1">
                                            <p className="font-medium text-slate-900 dark:text-slate-100">{ret.item}</p>
                                            <p className="text-xs text-slate-500">{ret.user}</p>
                                            <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${ret.color}`}>
                                                {ret.status}
                                            </span>
                                        </div>
                                        <button className="flex items-center gap-1 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
                                            <ClipboardCheck className="h-3.5 w-3.5" />
                                            Input Kondisi
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
