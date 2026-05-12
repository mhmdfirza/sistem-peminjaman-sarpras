
import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/layouts/admin-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Clock, History, User, Package, Hammer, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

interface HistoryItem {
    id: number;
    tgl_pengembalian: string;
    kondisi_saat_pengembalian: string;
    deskripsi_kerusakan: string;
    foto_kondisi: string;
    peminjaman: {
        kode_peminjaman: string;
        user: { name: string };
    };
    petugas: { name: string };
}

interface ConditionHistory {
    id: number;
    kondisi_sebelumnya: string;
    kondisi_setelahnya: string;
    deskripsi: string;
    created_at: string;
    petugas: { name: string };
    peminjaman?: { kode_peminjaman: string };
}

interface Props {
    sarpras: {
        id: number;
        nama: string;
        kode: string;
        kondisi_saat_ini: string;
        status: string;
    };
    history: HistoryItem[];
    conditionHistories: ConditionHistory[];
}

export default function AssetHistory({ sarpras, history, conditionHistories }: Props) {
    const getConditionBadge = (condition: string) => {
        switch (condition) {
            case 'baik': return <Badge className="bg-green-100 text-green-700 border-green-200">Baik</Badge>;
            case 'rusak_ringan': return <Badge variant="outline" className="text-orange-600 border-orange-200">Rusak Ringan</Badge>;
            case 'rusak_berat': return <Badge variant="destructive">Rusak Berat</Badge>;
            case 'hilang': return <Badge className="bg-slate-900 text-white">Hilang</Badge>;
            default: return <Badge variant="outline">{condition}</Badge>;
        }
    };

    return (
        <AdminLayout breadcrumbs={[{ title: 'Sarpras', href: '/sarpras' }, { title: 'Riwayat Aset', href: '#' }]}>
            <Head title={`Riwayat ${sarpras.nama}`} />

            <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <History className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">Riwayat & Audit Trail Aset</h1>
                            <p className="text-muted-foreground">{sarpras.nama} ({sarpras.kode})</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        {getConditionBadge(sarpras.kondisi_saat_ini)}
                        <Badge variant={sarpras.status === 'tersedia' ? 'secondary' : 'outline'} className={sarpras.status === 'tersedia' ? 'bg-green-500 text-white border-none' : ''}>
                            {sarpras.status.replace('_', ' ')}
                        </Badge>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Riwayat Pengembalian</CardTitle>
                                <CardDescription>Data setiap kali barang ini dikembalikan dari peminjaman.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Tanggal</TableHead>
                                            <TableHead>Peminjam</TableHead>
                                            <TableHead>Kondisi</TableHead>
                                            <TableHead>Petugas</TableHead>
                                            <TableHead>Foto</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {history.length === 0 && (
                                            <TableRow>
                                                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                                                    Belum ada riwayat pengembalian.
                                                </TableCell>
                                            </TableRow>
                                        )}
                                        {history.map((item) => (
                                            <TableRow key={item.id}>
                                                <TableCell className="whitespace-nowrap">
                                                    {format(new Date(item.tgl_pengembalian), 'dd MMM yyyy HH:mm', { locale: id })}
                                                </TableCell>
                                                <TableCell>
                                                    <div className="font-medium">{item.peminjaman.user.name}</div>
                                                    <div className="text-xs text-muted-foreground">{item.peminjaman.kode_peminjaman}</div>
                                                </TableCell>
                                                <TableCell>{getConditionBadge(item.kondisi_saat_pengembalian)}</TableCell>
                                                <TableCell>{item.petugas.name}</TableCell>
                                                <TableCell>
                                                    {item.foto_kondisi ? (
                                                        <a href={`/storage/${item.foto_kondisi}`} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline text-xs">
                                                            Lihat Foto
                                                        </a>
                                                    ) : '-'}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Hammer className="h-4 w-4" /> Audit Kondisi
                                </CardTitle>
                                <CardDescription>Catatan perubahan status fisik barang.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {conditionHistories.length === 0 && (
                                    <p className="text-sm text-center py-4 text-muted-foreground italic">Belum ada perubahan kondisi tercatat.</p>
                                )}
                                {conditionHistories.map((ch) => (
                                    <div key={ch.id} className="relative pl-6 pb-6 border-l last:pb-0">
                                        <div className="absolute left-[-5px] top-1 w-[9px] h-[9px] rounded-full bg-blue-500" />
                                        <div className="space-y-1">
                                            <div className="flex justify-between items-start">
                                                <span className="text-xs font-semibold text-muted-foreground">
                                                    {format(new Date(ch.created_at), 'dd/MM/yyyy HH:mm')}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm">
                                                <Badge variant="outline" className="text-[10px] h-4">{ch.kondisi_sebelumnya}</Badge>
                                                <span>→</span>
                                                <Badge variant="outline" className="text-[10px] h-4 bg-blue-50">{ch.kondisi_setelahnya}</Badge>
                                            </div>
                                            <p className="text-xs bg-slate-50 p-2 rounded mt-2 border italic">{ch.deskripsi}</p>
                                            <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-1">
                                                <User className="h-3 w-3" /> {ch.petugas.name}
                                                {ch.peminjaman && <span className="ml-auto">({ch.peminjaman.kode_peminjaman})</span>}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
