import { Head } from '@inertiajs/react';
import {
    AlertCircle,
    Archive,
    ArrowUpRight,
    CheckCircle2,
    Clock,
    Filter,
    Package,
    Plus,
    Search,
} from 'lucide-react';
import { Link } from '@inertiajs/react';

import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard Pengguna',
        href: '/dashboard',
    },
];

export default function UserDashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                {/* Welcome Banner */}
                <div className="relative overflow-hidden rounded-xl bg-slate-900 p-6 text-white shadow-lg dark:bg-slate-800">
                    <div className="relative z-10">
                        <h2 className="text-2xl font-bold">Selamat Datang, di Sarpras!</h2>
                        <p className="mt-2 text-slate-300">
                            Silakan ajukan peminjaman barang atau laporkan kerusakan fasilitas di sini.
                        </p>
                        <div className="mt-6 flex gap-3">
                            <Link href="/loans/create" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
                                <Plus className="h-4 w-4" />
                                Peminjaman Baru
                            </Link>
                            <Link href="/issues/create" className="inline-flex items-center gap-2 rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-600">
                                <AlertCircle className="h-4 w-4" />
                                Lapor Kerusakan
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Status Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Peminjaman Aktif</CardTitle>
                            <Package className="h-4 w-4 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">1</div>
                            <p className="text-xs text-muted-foreground">
                                Item sedang Anda bawa
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Menunggu Persetujuan</CardTitle>
                            <Clock className="h-4 w-4 text-orange-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">0</div>
                            <p className="text-xs text-muted-foreground">
                                Pengajuan dalam proses
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pengaduan Saya</CardTitle>
                            <AlertCircle className="h-4 w-4 text-red-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">1</div>
                            <p className="text-xs text-muted-foreground">
                                Laporan sedang ditangani
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Peminjaman</CardTitle>
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">12</div>
                            <p className="text-xs text-muted-foreground">
                                Riwayat peminjaman sukses
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    {/* Catalog Section */}
                    <div className="md:col-span-2 space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Sarpras Tersedia</h3>
                            <button className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700">
                                Lihat Semua <ArrowUpRight className="h-4 w-4" />
                            </button>
                        </div>

                        {/* Search & Filter */}
                        <div className="flex gap-2">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Cari alat (Laptop, Proyektor...)"
                                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                                />
                            </div>
                            <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                                <Filter className="h-4 w-4" /> Filter
                            </button>
                        </div>

                        {/* Items Grid */}
                        <div className="grid gap-4 sm:grid-cols-2">
                            {[
                                { name: 'Laptop Lenovo ThinkPad', cat: 'Elektronik', stock: 5, img: '💻' },
                                { name: 'Proyektor Epson EB-X', cat: 'Elektronik', stock: 2, img: '📽️' },
                                { name: 'Kabel VGA 15m', cat: 'Aksesoris', stock: 10, img: '🔌' },
                                { name: 'Kamera DSLR Canon', cat: 'Multimedia', stock: 0, img: '📸' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-blue-500 dark:border-slate-700 dark:bg-slate-900">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-2xl dark:bg-slate-800">
                                        {item.img}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-medium text-slate-900 dark:text-white">{item.name}</h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-xs text-slate-500">{item.cat}</span>
                                            {item.stock > 0 ? (
                                                <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                                    {item.stock} Tersedia
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                                                    Stok Habis
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    {item.stock > 0 && (
                                        <button className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400">
                                            <Plus className="h-4 w-4" />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* History Sidebar */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Riwayat Terakhir</h3>
                        <Card>
                            <CardContent className="p-0">
                                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {[
                                        { item: 'Proyektor Epson', date: '20 Jan', status: 'Selesai', color: 'text-green-600' },
                                        { item: 'Kabel HDMI', date: '18 Jan', status: 'Selesai', color: 'text-green-600' },
                                        { item: 'Speaker Portable', date: 'Currently', status: 'Aktif', color: 'text-blue-600' },
                                    ].map((hist, i) => (
                                        <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                            <div className="space-y-1">
                                                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{hist.item}</p>
                                                <p className="text-xs text-slate-500">{hist.date}</p>
                                            </div>
                                            <span className={`text-xs font-medium ${hist.color}`}>
                                                {hist.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <div className="border-t border-slate-100 p-3 text-center dark:border-slate-800">
                                    <Link href="/loans/history" className="text-xs font-medium text-blue-600 hover:text-blue-700">
                                        Lihat Semua Riwayat
                                    </Link>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
