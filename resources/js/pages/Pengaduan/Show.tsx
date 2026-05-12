import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { ArrowLeft, CheckCircle, Clock, MapPin, MessageSquare, Send, User, Building, Save, Calendar } from 'lucide-react';
import { FormEventHandler } from 'react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';

// Types (should actully be in a shared type file)
interface UserType {
    id: number;
    name: string;
    avatar?: string;
}

interface Comment {
    id: number;
    user: UserType;
    isi_komentar: string;
    created_at: string;
}

interface PengaduanType {
    id: number;
    judul: string;
    deskripsi: string;
    status: string;
    progress: number;
    lokasi: string;
    image: string | null;
    created_at: string;
    user: UserType;
    departemen?: { id: number, nama_departemen: string };
    barang?: { id: number, nama: string };
    petugas?: UserType;
    petugas_id?: number;
    komentar: Comment[];
}

interface Props {
    pengaduan: PengaduanType;
    can: {
        update_status: boolean;
        assign_petugas: boolean;
        add_comment: boolean;
    };
    petugasList?: UserType[];
}

const statusColors: Record<string, string> = {
    open: 'bg-blue-500',
    in_progress: 'bg-yellow-500',
    waiting: 'bg-orange-500',
    resolved: 'bg-green-500',
    closed: 'bg-gray-500',
};

export default function Show({ pengaduan, can, petugasList = [] }: Props) {
    const { auth } = usePage<SharedData>().props;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Pengaduan', href: '/pengaduan' },
        { title: 'Detail', href: `/pengaduan/${pengaduan.id}` },
    ];

    // Comment Form
    const { data: commentData, setData: setCommentData, post: postComment, processing: commentProcessing, reset: resetComment, errors: commentErrors } = useForm({
        isi_komentar: '',
    });

    const submitComment: FormEventHandler = (e) => {
        e.preventDefault();
        postComment(route('pengaduan.komentar.store', pengaduan.id), {
            onSuccess: () => resetComment(),
        });
    };

    // Update Status/Progress Form
    const { data: updateData, setData: setUpdateData, put: putUpdate, processing: updateProcessing, errors: updateErrors } = useForm({
        status: pengaduan.status,
        progress: pengaduan.progress,
        petugas_id: pengaduan.petugas_id ? String(pengaduan.petugas_id) : '',
        tanggal_pengerjaan: new Date().toISOString().split('T')[0],
        kondisi_barang: pengaduan.barang?.kondisi_saat_ini || 'baik', // Fallback to baik or specific field
    });

    const submitUpdate: FormEventHandler = (e) => {
        e.preventDefault();
        putUpdate(route('pengaduan.update', pengaduan.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Detail Pengaduan #${pengaduan.id}`} />

            <div className="flex flex-col gap-6 p-4 md:p-6 lg:flex-row">
                {/* Left Column: Details */}
                <div className="flex flex-1 flex-col gap-6">
                    <div className="flex items-start justify-between">
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">{pengaduan.judul}</h1>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                <Clock className="size-4" />
                                <span>{new Date(pengaduan.created_at).toLocaleDateString()} {new Date(pengaduan.created_at).toLocaleTimeString()}</span>
                                <span>•</span>
                                <User className="size-4" />
                                <span>{pengaduan.user.name}</span>
                            </div>
                        </div>
                        <Badge className={`${statusColors[pengaduan.status] || 'bg-gray-500'} text-white`}>
                            {pengaduan.status.replace('_', ' ').toUpperCase()}
                        </Badge>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle>Deskripsi Masalah</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="whitespace-pre-wrap">{pengaduan.deskripsi}</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 text-sm">
                                <div className="flex items-center gap-2">
                                    <Building className="size-4 text-muted-foreground" />
                                    <span className="font-semibold">Departemen:</span>
                                    <span>{pengaduan.departemen?.nama_departemen || '-'}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="size-4 text-muted-foreground" />
                                    <span className="font-semibold">Lokasi:</span>
                                    <span>{pengaduan.lokasi}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="size-4 text-muted-foreground" />
                                    <span className="font-semibold">Barang:</span>
                                    <span>{pengaduan.barang?.nama || '-'}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <User className="size-4 text-muted-foreground" />
                                    <span className="font-semibold">Petugas:</span>
                                    <span>{pengaduan.petugas?.name || 'Belum ditugaskan'}</span>
                                </div>
                            </div>

                            {/* Image Attachment */}
                            {pengaduan.image && (
                                <div className="mt-4">
                                    <span className="text-sm font-semibold mb-2 block">Foto Bukti:</span>
                                    <div className="relative overflow-hidden rounded-md border bg-muted max-w-sm">
                                        <img
                                            src={`/storage/${pengaduan.image}`}
                                            alt="Bukti Pengaduan"
                                            className="h-auto w-full object-cover"
                                        />
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Timeline & Komentar</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-8">
                                {pengaduan.komentar.length === 0 ? (
                                    <p className="text-muted-foreground text-sm text-center py-4">Belum ada komentar atau riwayat.</p>
                                ) : (
                                    pengaduan.komentar.map((komentar) => (
                                        <div key={komentar.id} className="flex gap-4">
                                            <Avatar className="size-8">
                                                <AvatarImage src={komentar.user.avatar} alt={komentar.user.name} />
                                                <AvatarFallback>{komentar.user.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex-1 space-y-1">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm font-medium">{komentar.user.name}</span>
                                                    <span className="text-xs text-muted-foreground">
                                                        {new Date(komentar.created_at).toLocaleString()}
                                                    </span>
                                                </div>
                                                <div className="text-sm text-foreground bg-muted/50 p-3 rounded-md">
                                                    {komentar.isi_komentar.startsWith('[SYSTEM]') ? (
                                                        <span className="text-muted-foreground italic text-xs block">
                                                            {komentar.isi_komentar.replace('[SYSTEM]', '').trim()}
                                                        </span>
                                                    ) : (
                                                        komentar.isi_komentar
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </CardContent>
                        {can.add_comment && (
                            <CardFooter>
                                <form onSubmit={submitComment} className="w-full space-y-4">
                                    <div className="flex gap-4">
                                        <Avatar className="size-8 mt-1">
                                            <AvatarFallback>{auth.user.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                                        </Avatar>
                                        <div className="flex-1 space-y-2">
                                            <Textarea
                                                placeholder="Tulis komentar..."
                                                value={commentData.isi_komentar}
                                                onChange={(e) => setCommentData('isi_komentar', e.target.value)}
                                                required
                                            />
                                            {commentErrors.isi_komentar && <p className="text-sm text-destructive">{commentErrors.isi_komentar}</p>}
                                            <div className="flex justify-end">
                                                <Button type="submit" size="sm" disabled={commentProcessing}>
                                                    <Send className="mr-2 size-3" />
                                                    Kirim Komentar
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </CardFooter>
                        )}
                    </Card>
                </div>

                {/* Right Column: Actions */}
                <div className="flex w-full flex-col gap-6 lg:w-[350px]">
                    {/* Progress Indicator */}
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg">Progress</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col gap-2">
                                <div className="flex justify-between text-sm font-medium">
                                    <span>Status: {pengaduan.status.replace('_', ' ').toUpperCase()}</span>
                                    <span>{pengaduan.progress}%</span>
                                </div>
                                <div className="h-2 w-full rounded-full bg-secondary">
                                    <div
                                        className="h-full rounded-full bg-primary transition-all"
                                        style={{ width: `${pengaduan.progress}%` }}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Update Action Form (Admin/Petugas Only) */}
                    {can.update_status && (
                        <Card className="border-primary/20">
                            <CardHeader>
                                <CardTitle className="text-lg">Update Status</CardTitle>
                                <CardDescription>Ubah status dan progress pengerjaan.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={submitUpdate} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="status">Status</Label>
                                        <Select
                                            value={updateData.status}
                                            onValueChange={(val) => setUpdateData('status', val)}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Pilih Status" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="open">Open</SelectItem>
                                                <SelectItem value="in_progress">In Progress</SelectItem>
                                                <SelectItem value="waiting">Waiting</SelectItem>
                                                <SelectItem value="resolved">Resolved</SelectItem>
                                                <SelectItem value="closed">Closed</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="tanggal_pengerjaan">Tanggal Pengerjaan</Label>
                                        <Input
                                            id="tanggal_pengerjaan"
                                            type="date"
                                            value={updateData.tanggal_pengerjaan}
                                            onChange={(e) => setUpdateData('tanggal_pengerjaan', e.target.value)}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="kondisi_barang">Kondisi Barang Saat Ini</Label>
                                        <Select
                                            value={updateData.kondisi_barang}
                                            onValueChange={(val) => setUpdateData('kondisi_barang', val)}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Pilih Kondisi" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="baik">Baik</SelectItem>
                                                <SelectItem value="rusak_ringan">Rusak Ringan</SelectItem>
                                                <SelectItem value="rusak_berat">Rusak Berat</SelectItem>
                                                <SelectItem value="hilang">Hilang</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="progress">Progress (%)</Label>
                                        <Input
                                            id="progress"
                                            type="number"
                                            min="0"
                                            max="100"
                                            value={updateData.progress}
                                            onChange={(e) => setUpdateData('progress', Number(e.target.value))}
                                        />
                                    </div>

                                    {can.assign_petugas && (
                                        <div className="space-y-2">
                                            <Label htmlFor="petugas">Assign Petugas</Label>
                                            <Select
                                                value={updateData.petugas_id}
                                                onValueChange={(val) => setUpdateData('petugas_id', val)}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Pilih Petugas (Opsional)" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="unassigned">Belum Ditugaskan</SelectItem>
                                                    {petugasList.map((p) => (
                                                        <SelectItem key={p.id} value={String(p.id)}>
                                                            {p.name}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    )}

                                    <Button type="submit" className="w-full" disabled={updateProcessing}>
                                        <Save className="mr-2 size-4" />
                                        Simpan Perubahan
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
