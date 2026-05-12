import React, { useState, useEffect, useRef } from 'react';
import { useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { ChecklistForm, ChecklistItem, KelengkapanItem } from '@/components/peminjaman/checklist-form';
import { Loader2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

interface Peminjaman {
    id: number;
    kode_peminjaman: string;
    jumlah: number;
    sarpras_id: number;
    sarpras: {
        nama: string;
    };
    user: {
        name: string;
    };
    pickup_qr_code?: {
        token: string;
    };
}

interface PickupFormProps {
    peminjaman: Peminjaman;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Form Pengambilan',
        href: '#',
    },
];

export default function FormPengambilan({ peminjaman }: PickupFormProps) {
    const { toast } = useToast();

    // Default initial checklist
    const defaultKelengkapan: KelengkapanItem[] = [
        { label: 'Unit', checked: true, is_custom: false },
        { label: 'Kabel/Charger', checked: true, is_custom: false },
        { label: 'Tas/Box', checked: true, is_custom: false },
    ];

    const initialChecklist: ChecklistItem[] = [{
        sarpras_id: peminjaman.sarpras_id,
        nama_item: peminjaman.sarpras.nama,
        condition_status: 'baik',
        kelengkapan: defaultKelengkapan,
        catatan: "",
        jumlah_diserahkan: peminjaman.jumlah,
    }];

    const { data, setData, post, processing, errors } = useForm({
        items_checklist: initialChecklist,
        foto_awal: null as File | null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('peminjaman.submit-pickup', peminjaman.id));
    };


    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Form Pengambilan Barang" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Form Pengambilan Barang</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="mb-6 grid gap-2">
                            <div className="text-sm font-medium text-muted-foreground">Detail Peminjaman</div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label>Kode Peminjaman</Label>
                                    <div className="font-mono">{peminjaman.kode_peminjaman}</div>
                                </div>
                                <div>
                                    <Label>Peminjam</Label>
                                    <div>{peminjaman.user.name}</div>
                                </div>
                            </div>


                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">

                            {/* Foto Awal Input */}
                            <div className="space-y-2">
                                <Label htmlFor="foto_awal">Foto Kondisi Awal (Wajib)</Label>
                                <Input
                                    id="foto_awal"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setData('foto_awal', e.target.files ? e.target.files[0] : null)}
                                    className="cursor-pointer"
                                />
                                {errors.foto_awal && (
                                    <p className="text-sm text-destructive">{errors.foto_awal}</p>
                                )}
                                <p className="text-xs text-muted-foreground">
                                    Upload foto kondisi barang saat diserahkan.
                                </p>
                            </div>

                            <ChecklistForm
                                items={data.items_checklist}
                                mode="pickup"
                                onUpdate={(items) => setData('items_checklist', items)}
                                sarprasName={peminjaman.sarpras.nama}
                                sarprasId={peminjaman.sarpras_id}
                            />

                            <div className="flex justify-end gap-2">
                                <Button
                                    type="submit"
                                    disabled={processing}
                                    size="lg"
                                >
                                    {processing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Konfirmasi Pengambilan & Serahkan Barang
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
