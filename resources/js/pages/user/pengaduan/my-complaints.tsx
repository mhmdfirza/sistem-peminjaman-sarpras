import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/status-badge';
import { AlertCircle, Plus, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { format } from 'date-fns';

interface Props {
    pengaduan: {
        data: Array<{
            id: number;
            judul: string;
            deskripsi: string;
            lokasi: string;
            status: string;
            created_at: string;
            petugas?: { name: string };
        }>;
        links: any[];
    }
}

export default function MyComplaints({ pengaduan }: Props) {
    const [search, setSearch] = useState('');

    return (
        <AppLayout breadcrumbs={[
            { title: 'Pengaduan Saya', href: route('pengaduan.index') },
        ]}>
            <Head title="Pengaduan Saya" />

            <div className="flex flex-1 flex-col gap-6 p-4">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Pengaduan Saya</h1>
                        <p className="text-muted-foreground">
                            Laporkan kerusakan atau masalah fasilitas sekolah.
                        </p>
                    </div>
                    <Button onClick={() => router.visit(route('pengaduan.store'))} disabled>
                        <Plus className="mr-2 h-4 w-4" />
                        Buat Pengaduan (Coming Soon)
                    </Button>
                </div>

                {/* List */}
                <div className="grid gap-4">
                    {pengaduan.data.length === 0 ? (
                        <Card>
                            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                                <AlertCircle className="h-12 w-12 text-slate-300 mb-4" />
                                <h3 className="text-lg font-medium text-slate-900">Belum ada pengaduan</h3>
                                <p className="text-slate-500 max-w-sm mt-2">
                                    Anda belum pernah membuat laporan pengaduan. Jika Anda menemukan fasilitas rusak, segera laporkan.
                                </p>
                            </CardContent>
                        </Card>
                    ) : (
                        pengaduan.data.map((item) => (
                            <Card key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer" onClick={() => router.visit(route('pengaduan.show', item.id))}>
                                <CardContent className="p-6">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <h3 className="font-semibold text-lg">{item.judul}</h3>
                                                <StatusBadge status={item.status} type="pengaduan" />
                                            </div>
                                            <p className="text-sm text-muted-foreground line-clamp-2">
                                                {item.deskripsi}
                                            </p>
                                            <div className="flex items-center gap-4 text-xs text-slate-500 mt-2">
                                                <span>{format(new Date(item.created_at), "dd MMM yyyy")}</span>
                                                <span>•</span>
                                                <span>{item.lokasi}</span>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
