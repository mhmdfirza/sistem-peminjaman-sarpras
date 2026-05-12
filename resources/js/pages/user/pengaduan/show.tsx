import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/status-badge';
import { ArrowLeft, Clock } from 'lucide-react';
import { format } from 'date-fns';

interface Props {
    pengaduan: {
        id: number;
        judul: string;
        deskripsi: string;
        lokasi: string;
        jenis_sarpras: string;
        foto_url: string | null;
        status: string;
        created_at: string;
        petugas?: { name: string };
        catatan_pengaduan: Array<{
            id: number;
            catatan: string;
            created_at: string;
            user: { name: string };
        }>;
    };
}

export default function ShowComplaint({ pengaduan }: Props) {
    return (
        <AppLayout breadcrumbs={[
            { title: 'Pengaduan Saya', href: route('pengaduan.index') },
            { title: 'Detail', href: '#' },
        ]}>
            <Head title={`Pengaduan: ${pengaduan.judul}`} />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <div className="flex items-center gap-4">
                    <Link href={route('pengaduan.index')}>
                        <Button variant="outline" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Detail Pengaduan</h1>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    <div className="md:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div className="space-y-1">
                                        <CardTitle>{pengaduan.judul}</CardTitle>
                                        <p className="text-sm text-muted-foreground">{pengaduan.lokasi} • {pengaduan.jenis_sarpras}</p>
                                    </div>
                                    <StatusBadge status={pengaduan.status} type="pengaduan" />
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <h4 className="text-sm font-medium mb-2">Deskripsi Masalah</h4>
                                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                        {pengaduan.deskripsi}
                                    </p>
                                </div>

                                {pengaduan.foto_url && (
                                    <div className="mt-4">
                                        <h4 className="text-sm font-medium mb-2">Foto Bukti</h4>
                                        <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-slate-100">
                                            <img
                                                src={`/storage/${pengaduan.foto_url}`}
                                                alt="Bukti Pengaduan"
                                                className="object-cover w-full h-full"
                                            />
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* History / Notes */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Riwayat Penanganan</h3>
                            <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 space-y-8 pl-6 py-2">
                                <div className="relative">
                                    <span className="absolute -left-[33px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-slate-200 ring-4 ring-white dark:bg-slate-800 dark:ring-slate-950" />
                                    <div className="flex flex-col gap-1">
                                        <span className="text-sm font-medium">Laporan Dibuat</span>
                                        <span className="text-xs text-muted-foreground">
                                            {format(new Date(pengaduan.created_at), "d MMMM yyyy, HH:mm")}
                                        </span>
                                    </div>
                                </div>

                                {pengaduan.catatan_pengaduan?.map((note) => (
                                    <div key={note.id} className="relative">
                                        <span className="absolute -left-[33px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-100 ring-4 ring-white dark:bg-blue-900/30 dark:ring-slate-950" />
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-medium">{note.user.name}</span>
                                                <span className="text-xs text-muted-foreground">
                                                    {format(new Date(note.created_at), "d MMM, HH:mm")}
                                                </span>
                                            </div>
                                            <div className="rounded-lg bg-slate-50 p-3 text-sm dark:bg-slate-900/50">
                                                {note.catatan}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-base">Status Terkini</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4 text-sm">
                                    <div>
                                        <span className="text-muted-foreground block mb-1">Status</span>
                                        <StatusBadge status={pengaduan.status} type="pengaduan" />
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground block mb-1">Petugas Penanggung Jawab</span>
                                        <p className="font-medium">
                                            {pengaduan.petugas ? pengaduan.petugas.name : '-'}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
