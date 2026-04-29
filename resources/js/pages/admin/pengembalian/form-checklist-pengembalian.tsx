import { useState } from "react";
import { Head, useForm } from "@inertiajs/react";
import AdminLayout from "@/layouts/admin-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ChecklistForm, ChecklistItem, KelengkapanItem } from "@/components/peminjaman/checklist-form";
import { Loader2, PackageCheck } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";

interface Peminjaman {
    id: number;
    kode_peminjaman: string;
    sarpras: {
        id: number;
        nama: string;
        kode: string;
    };
    user: {
        name: string;
        email: string;
    };
    details: {
        id: number;
        peminjaman_id: number;
        kondisi_fisik: string;
        kelengkapan: KelengkapanItem[]; // Now typed as array of objects
        catatan: string;
    }[];
}

interface Props {
    peminjaman: Peminjaman;
}

export default function FormChecklistPengembalian({ peminjaman }: Props) {
    const { toast } = useToast();

    // Transform pickup details to return checklists (initial state)
    const initialChecklists: ChecklistItem[] = peminjaman.details.map((item, index) => {
        // Ensure kelengkapan is array of objects (handle legacy data if any)
        const parsedKelengkapan: KelengkapanItem[] = Array.isArray(item.kelengkapan)
            ? item.kelengkapan.map((k: any) => typeof k === 'string'
                ? { label: k, checked: true, is_custom: false } // Legacy stirng support
                : k
            )
            : [];

        return {
            detail_peminjaman_id: item.id,
            sarpras_id: peminjaman.sarpras.id,
            nama_item: `${peminjaman.sarpras.nama} (Unit ${index + 1})`,
            condition_status: 'baik',
            kelengkapan: parsedKelengkapan,
            original_kelengkapan: parsedKelengkapan, // Pass original for comparison
            catatan: "",
            jumlah_diserahkan: 1
        };
    });

    const { data, setData, post, processing, errors } = useForm({
        items_checklist: initialChecklists,
        kondisi_saat_pengembalian: 'baik' as string,
        deskripsi_kerusakan: '',
        foto: null as File | null,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Requirement 9: Deskripsi Kerusakan wajib diisi jika kondisi != baik
        if (data.kondisi_saat_pengembalian !== 'baik' && !data.deskripsi_kerusakan.trim()) {
            toast({
                title: "Validasi Gagal",
                description: "Deskripsi kerusakan wajib diisi untuk kondisi barang selain baik.",
                variant: "destructive"
            });
            return;
        }



        post(route("pengembalian.store"), {
            onSuccess: () => {
                toast({
                    title: "Berhasil",
                    description: "Pengembalian barang telah diproses dan status aset telah disinkronkan.",
                });
            },
            onError: (err) => {
                if (err.message) {
                    toast({
                        title: "Gagal",
                        description: err.message,
                        variant: "destructive"
                    });
                }
            }
        });
    };

    return (
        <AdminLayout breadcrumbs={[{ title: 'Pengembalian', href: '/pengembalian' }, { title: 'Verifikasi', href: '#' }]}>
            <Head title="Verifikasi Pengembalian Barang" />

            <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Verifikasi Pengembalian Barang</h1>
                        <p className="text-muted-foreground">
                            Bandingkan kondisi barang saat ini dengan daftar saat pengambilan.
                        </p>
                    </div>
                    <div className="bg-blue-50 px-3 py-1 rounded-full border border-blue-100 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                        <span className="text-xs font-semibold text-blue-700">QR-Verified Session</span>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">Info Peminjaman</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm">
                            <div className="grid grid-cols-3 gap-2">
                                <span className="font-semibold text-muted-foreground">Kode</span>
                                <span className="col-span-2 font-mono">{peminjaman.kode_peminjaman}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                <span className="font-semibold text-muted-foreground">Peminjam</span>
                                <span className="col-span-2">{peminjaman.user.name}</span>
                            </div>
                            <div className="grid grid-cols-3 gap-2">
                                <span className="font-semibold text-muted-foreground">Barang</span>
                                <span className="col-span-2 font-medium text-blue-600">
                                    {peminjaman.sarpras.nama}
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">Status Umum Barang</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="kondisi">Kondisi Utama <span className="text-red-500">*</span></Label>
                                <Select
                                    value={data.kondisi_saat_pengembalian}
                                    onValueChange={(val) => setData('kondisi_saat_pengembalian', val)}
                                >
                                    <SelectTrigger id="kondisi">
                                        <SelectValue placeholder="Pilih kondisi..." />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="baik">✅ Baik (Normal)</SelectItem>
                                        <SelectItem value="rusak_ringan">⚠️ Rusak Ringan (Lecet/Gores)</SelectItem>
                                        <SelectItem value="rusak_berat">❌ Rusak Berat (Mati/Hancur)</SelectItem>
                                        <SelectItem value="hilang">⛔ Hilang</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            {data.kondisi_saat_pengembalian !== 'baik' && (
                                <div className="space-y-2">
                                    <Label htmlFor="deskripsi">Deskripsi Kerusakan/Kehilangan <span className="text-red-500">*</span></Label>
                                    <Textarea
                                        id="deskripsi"
                                        value={data.deskripsi_kerusakan}
                                        onChange={(e) => setData('deskripsi_kerusakan', e.target.value)}
                                        placeholder="Wajib diisi jika barang tidak baik..."
                                        className={errors.deskripsi_kerusakan ? "border-red-500" : ""}
                                    />
                                    {errors.deskripsi_kerusakan && <p className="text-red-500 text-xs">{errors.deskripsi_kerusakan}</p>}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Dokumentasi Kondisi <span className="text-red-500">*</span></CardTitle>
                            <CardDescription>Upload foto kondisi fisik barang saat dikembalikan.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid w-full items-center gap-1.5">
                                <Input
                                    id="foto"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setData('foto', e.target.files?.[0] || null)}
                                    className={errors.foto ? "border-red-500" : ""}
                                />
                                <p className="text-xs text-muted-foreground">Format: JPG, PNG. Maksimal 5MB.</p>
                                {errors.foto && <p className="text-red-500 text-xs">{errors.foto}</p>}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Checklist Kelengkapan & Kondisi</CardTitle>
                            <CardDescription>
                                Periksa setiap item yang ada di daftar ini secara mendalam.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ChecklistForm
                                items={data.items_checklist}
                                mode="return"
                                onUpdate={(items) => setData('items_checklist', items)}
                            />
                        </CardContent>
                    </Card>

                    <div className="flex justify-end pt-4">
                        <Button
                            type="submit"
                            size="lg"
                            disabled={processing}
                            className={data.kondisi_saat_pengembalian !== 'baik' ? "bg-orange-600 hover:bg-orange-700" : "bg-green-600 hover:bg-green-700"}
                        >
                            {processing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PackageCheck className="mr-2 h-4 w-4" />}
                            {data.kondisi_saat_pengembalian !== 'baik' ? 'Proses Pengembalian (Update Status Aset)' : 'Konfirmasi Pengembalian Selesai'}
                        </Button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}
