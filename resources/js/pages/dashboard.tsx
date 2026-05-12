import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type PageProps } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { QrCode, ClipboardList, History, ArrowRight, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { router } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: route('dashboard'),
    },
];

export default function Dashboard({ stats, activeLoans }: { stats: any, activeLoans: any[] }) {
    const { auth } = usePage<PageProps>().props;
    const user = auth.user;

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'waiting': return 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20';
            case 'approved':
            case 'waiting_for_pick': return 'bg-green-500/10 text-green-500 hover:bg-green-500/20';
            case 'on_loan': return 'bg-blue-500/10 text-blue-500 hover:bg-blue-500/20';
            case 'must_return': return 'bg-red-500/10 text-red-500 hover:bg-red-500/20';
            case 'returned': return 'bg-gray-500/10 text-gray-500 hover:bg-gray-500/20';
            default: return 'bg-gray-500/10 text-gray-500';
        }
    };

    const getStatusLabel = (status: string) => {
        switch (status) {
            case 'waiting': return 'Menunggu Persetujuan';
            case 'waiting_for_pick': return 'Siap Diambil';
            case 'on_loan': return 'Sedang Dipinjam';
            case 'must_return': return 'Terlambat / Harus Kembali';
            case 'completed': return 'Selesai';
            case 'rejected': return 'Ditolak';
            default: return status;
        }
    };

    // Filter active loans for user
    const userActiveLoans = activeLoans || [];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">

                {/* Welcome Section */}
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold tracking-tight">Halo, {user.name} 👋</h1>
                    <p className="text-muted-foreground">
                        Selamat datang kembali di Sistem Peminjaman Sarpras.
                    </p>
                </div>

                {/* Main Stats / Quick Actions */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {/* Active Loan Count */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Peminjaman Aktif</CardTitle>
                            <Clock className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{userActiveLoans.length}</div>
                            <p className="text-xs text-muted-foreground">
                                Barang sedang anda pinjam / proses
                            </p>
                        </CardContent>
                    </Card>

                    {/* Quick Action: New Loan */}
                    <Card className="cursor-pointer hover:bg-accent/50 transition-colors" onClick={() => router.visit(route('peminjaman.create'))}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Pinjam Barang</CardTitle>
                            <ClipboardList className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-primary">Buat Pengajuan Baru</span>
                                <ArrowRight className="h-4 w-4 ml-auto" />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Quick Action: History */}
                    <Card className="cursor-pointer hover:bg-accent/50 transition-colors" onClick={() => router.visit(route('peminjaman.index'))}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Riwayat Peminjaman</CardTitle>
                            <History className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">Lihat Semua</span>
                                <ArrowRight className="h-4 w-4 ml-auto" />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Active Loans List */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    <Card className="col-span-4">
                        <CardHeader>
                            <CardTitle>Peminjaman Berlangsung</CardTitle>
                            <CardDescription>
                                Daftar barang yang sedang Anda pinjam atau menunggu persetujuan.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {userActiveLoans.length > 0 ? (
                                <div className="space-y-4">
                                    {userActiveLoans.slice(0, 5).map((loan: any) => (
                                        <div key={loan.id} className="flex items-center justify-between rounded-lg border p-4">
                                            <div className="space-y-1">
                                                <p className="font-medium leading-none">{loan.sarpras?.nama || 'Unknown Item'}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {loan.kode_peminjaman} • {loan.jumlah} Unit
                                                </p>
                                                {loan.status === 'must_return' && (
                                                    <p className="text-xs font-semibold text-red-500 flex items-center gap-1">
                                                        <AlertCircle className="h-3 w-3" /> Overdue
                                                    </p>
                                                )}
                                            </div>
                                            <div className="flex flex-col items-end gap-2">
                                                <Badge className={getStatusColor(loan.status)} variant="outline">
                                                    {getStatusLabel(loan.status)}
                                                </Badge>
                                                {/* Action Buttons based on status */}
                                                {loan.status === 'waiting_for_pick' && (
                                                    <Button size="sm" variant="outline" onClick={() => router.visit(route('peminjaman.show', loan.id))}>
                                                        <QrCode className="mr-2 h-3 w-3" /> Lihat QR
                                                    </Button>
                                                )}
                                                {loan.status === 'must_return' && (
                                                    <Button size="sm" variant="destructive" onClick={() => router.visit(route('peminjaman.index'))}>
                                                        Ajukan Perpanjangan
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-8 text-center">
                                    <div className="rounded-full bg-muted p-3">
                                        <CheckCircle2 className="h-6 w-6 text-muted-foreground" />
                                    </div>
                                    <p className="mt-2 text-sm font-medium">Tidak ada peminjaman aktif</p>
                                    <p className="text-xs text-muted-foreground">Anda tidak memiliki barang yang sedang dipinjam saat ini.</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Quick Tips / Announcements (Optional) */}
                    <Card className="col-span-3">
                        <CardHeader>
                            <CardTitle>Informasi</CardTitle>
                            <CardDescription>
                                Panduan peminjaman sarpras.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm text-muted-foreground">
                            <ul className="list-disc pl-4 space-y-2">
                                <li>
                                    Pastikan mengembalikan barang tepat waktu untuk menghindari denda / sanksi.
                                </li>
                                <li>
                                    Jika barang rusak saat digunakan, segera laporkan ke petugas.
                                </li>
                                <li>
                                    Peminjaman dapat diperpanjang jika belum melewati batas waktu (overdue) atau jika sudah overdue dengan persetujuan khusus.
                                </li>
                                <li>
                                    Gunakan QR Code pada detail peminjaman untuk proses pengambilan dan pengembalian.
                                </li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
