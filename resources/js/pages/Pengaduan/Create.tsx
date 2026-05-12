import { Head, useForm } from '@inertiajs/react';
import { ArrowLeft, Save, Upload } from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SearchableSelect } from '@/components/ui/searchable-select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

interface Lokasi {
    id: number;
    nama_lokasi: string;
}

interface Departemen {
    id: number;
    nama_departemen: string;
    lokasi: Lokasi[];
}

interface ItemOption {
    value: number;
    label: string;
    lokasi_id: number | null;
}

interface Props {
    departemens: Departemen[];
    items: ItemOption[];
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Pengaduan',
        href: '/pengaduan',
    },
    {
        title: 'Buat Baru',
        href: '/pengaduan/create',
    },
];

export default function Create({ departemens, items }: Props) {
    const { data, setData, post, processing, errors, reset } = useForm({
        judul: '',
        deskripsi: '',
        departemen_id: '',
        barang_id: '',
        lokasi: '',
        image: null as File | null,
    });

    const [filteredItems, setFilteredItems] = useState<ItemOption[]>(items);
    // Determine valid location IDs for the selected department
    const validLocationIds = useMemo(() => {
        if (!data.departemen_id) return [];
        const dept = departemens.find(d => d.id === Number(data.departemen_id));
        return dept ? dept.lokasi.map(l => l.id) : [];
    }, [data.departemen_id, departemens]);

    useEffect(() => {
        if (!data.departemen_id) {
            setFilteredItems(items);
        } else {
            // Filter items that belong to the locations of the selected department
            // If item has no location (null), maybe show it? Or hide? 
            // Requirement implies specific items. Safe to show only matching.
            if (validLocationIds.length > 0) {
                setFilteredItems(items.filter(item => item.lokasi_id && validLocationIds.includes(item.lokasi_id)));
            } else {
                // Department has no locations? Show none? Or all?
                // Let's show none to encourage correct data, or maybe the department has no items mapping yet.
                setFilteredItems([]);
            }
        }
    }, [data.departemen_id, items, validLocationIds]);


    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('pengaduan.store'));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Buat Pengaduan" />

            <div className="flex max-w-2xl flex-col gap-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Buat Pengaduan Baru</h1>
                    <p className="text-muted-foreground">Laporkan masalah atau kerusakan barang.</p>
                </div>

                <form onSubmit={submit}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Formulir Pengaduan</CardTitle>
                            <CardDescription>Isi detail permasalahan dengan lengkap.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="judul">Judul Pengaduan</Label>
                                <Input
                                    id="judul"
                                    placeholder="Contoh: AC Ruang Guru Bocor"
                                    value={data.judul}
                                    onChange={(e) => setData('judul', e.target.value)}
                                    required
                                />
                                {errors.judul && <p className="text-sm text-destructive">{errors.judul}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="departemen_id">Tujuan Departemen</Label>
                                <Select
                                    value={data.departemen_id}
                                    onValueChange={(val) => setData('departemen_id', val)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih Departemen" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {departemens.map((dept) => (
                                            <SelectItem key={dept.id} value={String(dept.id)}>
                                                {dept.nama_departemen}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.departemen_id && <p className="text-sm text-destructive">{errors.departemen_id}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="barang_id">Barang yang Bermasalah</Label>
                                <SearchableSelect
                                    options={filteredItems}
                                    value={data.barang_id}
                                    onChange={(val) => setData('barang_id', String(val))}
                                    placeholder={!data.departemen_id ? "Pilih Departemen Dahulu" : "Cari Barang..."}
                                    disabled={!data.departemen_id}
                                />
                                {errors.barang_id && <p className="text-sm text-destructive">{errors.barang_id}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="lokasi">Lokasi Kejadian / Barang</Label>
                                <Input
                                    id="lokasi"
                                    placeholder="Contoh: Gedung A, Lantai 2"
                                    value={data.lokasi}
                                    onChange={(e) => setData('lokasi', e.target.value)}
                                    required
                                />
                                {errors.lokasi && <p className="text-sm text-destructive">{errors.lokasi}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="deskripsi">Deskripsi Masalah</Label>
                                <Textarea
                                    id="deskripsi"
                                    placeholder="Jelaskan detail kerusakan atau masalah yang terjadi..."
                                    className="min-h-[100px]"
                                    value={data.deskripsi}
                                    onChange={(e) => setData('deskripsi', e.target.value)}
                                    required
                                />
                                {errors.deskripsi && <p className="text-sm text-destructive">{errors.deskripsi}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="image">Foto Bukti (Opsional)</Label>
                                <div className="flex items-center gap-2">
                                    <Input
                                        id="image"
                                        type="file"
                                        className="cursor-pointer"
                                        accept="image/*"
                                        onChange={(e) => setData('image', e.target.files ? e.target.files[0] : null)}
                                    />
                                </div>
                                {errors.image && <p className="text-sm text-destructive">{errors.image}</p>}
                            </div>

                            <div className="flex justify-end gap-2 pt-4">
                                <Button variant="outline" type="button" onClick={() => window.history.back()}>
                                    Batal
                                </Button>
                                <Button type="submit" disabled={processing}>
                                    {processing ? 'Mengirim...' : 'Kirim Pengaduan'}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}
