import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Printer } from 'lucide-react';
import { format } from 'date-fns';

interface Props {
    peminjaman: {
        id: number;
        kode_peminjaman: string;
        user: { name: string; role: string; };
        sarpras: { nama: string; kode: string; lokasi: { nama: string } };
        lokasi_asal: { nama: string };
        jumlah: number;
        tgl_pinjam: string;
        tgl_kembali_rencana: string;
        tgl_kembali_actual: string | null;
        status: string;
        tujuan_peminjaman: string;
        alasan_ditolak: string | null;
        petugas: { name: string } | null;
        checklists?: Array<{
            id: number;
            type: string;
            item_name: string;
            condition_status: string;
            note: string | null;
            created_at: string;
        }>;
    };
}

export default function PeminjamanShow({ peminjaman }: Props) {
    return (
        <AppLayout breadcrumbs={[
            { title: 'Peminjaman', href: route('peminjaman.index') },
            { title: 'Detail', href: '#' },
        ]}>
            <Head title={`Detail Peminjaman ${peminjaman.kode_peminjaman}`} />

            <div className="flex flex-1 flex-col gap-6 p-4 max-w-4xl mx-auto w-full">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href={route('peminjaman.index')}>
                            <Button variant="outline" size="icon">
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">Detail Peminjaman</h1>
                            <p className="text-muted-foreground">{peminjaman.kode_peminjaman}</p>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Informasi Peminjaman</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <span className="text-muted-foreground">Status</span>
                                    <div className="mt-1">
                                        <StatusBadge status={peminjaman.status} type="peminjaman" />
                                    </div>
                                </div>
                                <div>
                                    <span className="text-muted-foreground">Jumlah Barang</span>
                                    <p className="font-medium mt-1">{peminjaman.jumlah} Unit</p>
                                </div>
                                <div>
                                    <span className="text-muted-foreground">Tanggal Pinjam</span>
                                    <p className="font-medium mt-1">
                                        {format(new Date(peminjaman.tgl_pinjam), "dd MMMM yyyy")}
                                    </p>
                                </div>
                                <div>
                                    <span className="text-muted-foreground">Rencana Kembali</span>
                                    <p className="font-medium mt-1">
                                        {format(new Date(peminjaman.tgl_kembali_rencana), "dd MMMM yyyy")}
                                    </p>
                                </div>
                                <div className="col-span-2">
                                    <span className="text-muted-foreground">Tujuan</span>
                                    <p className="mt-1">{peminjaman.tujuan_peminjaman || '-'}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Informasi Barang</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div className="col-span-2">
                                    <span className="text-muted-foreground">Nama Barang</span>
                                    <p className="font-medium text-lg mt-1">{peminjaman.sarpras.nama}</p>
                                </div>
                                <div>
                                    <span className="text-muted-foreground">Kode Barang</span>
                                    <p className="font-mono mt-1">{peminjaman.sarpras.kode}</p>
                                </div>
                                <div>
                                    <span className="text-muted-foreground">Lokasi Barang</span>
                                    <p className="font-medium mt-1">{peminjaman.sarpras.lokasi?.nama || '-'}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {peminjaman.checklists && peminjaman.checklists.length > 0 && (
                    <Card className="mt-6">
                        <CardHeader>
                            <CardTitle>Riwayat Kondisi Barang</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="relative overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                        <tr>
                                            <th className="px-6 py-3">Waktu</th>
                                            <th className="px-6 py-3">Tahap</th>
                                            <th className="px-6 py-3">Item</th>
                                            <th className="px-6 py-3">Kondisi</th>
                                            <th className="px-6 py-3">Catatan</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {peminjaman.checklists.map((check: any) => (
                                            <tr key={check.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                                <td className="px-6 py-4">
                                                    {format(new Date(check.created_at), "dd/MM/yyyy HH:mm")}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 rounded-full text-xs ${check.type === 'pickup'
                                                        ? 'bg-blue-100 text-blue-800'
                                                        : 'bg-purple-100 text-purple-800'
                                                        }`}>
                                                        {check.type === 'pickup' ? 'Pengambilan' : 'Pengembalian'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 font-medium">{check.item_name}</td>
                                                <td className="px-6 py-4">
                                                    <StatusBadge status={check.condition_status} type="kondisi" />
                                                </td>
                                                <td className="px-6 py-4">{check.note || '-'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}
