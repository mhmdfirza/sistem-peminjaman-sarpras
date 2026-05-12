import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from '@inertiajs/react';
import { useRef, useState, useEffect } from 'react';
import InputError from '@/components/input-error';
import { router } from '@inertiajs/react';
import { useConfirmation } from '@/context/confirmation-context';

// Helper types
interface Location {
    id: number;
    nama_lokasi: string;
}

interface Category {
    id: number;
    nama_kategori: string;
}

interface ItemModalProps {
    isOpen: boolean;
    onClose: () => void;
    item?: any; // If detailed type available use it, else any
    locations: Location[];
    categories: Category[];
}

import { usePage } from '@inertiajs/react';
import { SharedData } from '@/types';

// ... (imports remain)

export default function ItemModal({ isOpen, onClose, item, locations, categories }: ItemModalProps) {
    const { auth } = usePage<SharedData>().props;
    const isEdit = !!item;

    // Compute initial lokasi_id based on auth context
    const getInitialLokasiId = () => {
        if (item && item.lokasi_id) {
            return String(item.lokasi_id);
        }
        // For petugas, auto-set their assigned location
        if (auth.user.role === 'petugas' && auth.user.lokasi_tugas_id) {
            return String(auth.user.lokasi_tugas_id);
        }
        return '';
    };

    const { data, setData, post, put, processing, errors, reset, clearErrors, transform } = useForm({
        kode: '',
        nama: '',
        merk: '',
        category_id: '',
        keterangan: 'asset' as 'asset' | 'consumable',
        lokasi_id: getInitialLokasiId(),
        jumlah_stok: 0,
        tambah_stok: 0,
        kondisi_saat_ini: 'Baik',
        status: 'tersedia',
        catatan: '',
        frekuensi_maintenance: 0,
        // image removed
    });

    // Add confirmed flag to all requests
    transform((data) => ({
        ...data,
        confirmed: true,
    }));


    useEffect(() => {
        if (isOpen) {
            if (item) {
                setData({
                    kode: item.kode,
                    nama: item.nama,
                    merk: item.merk || '',
                    category_id: item.category_id ? String(item.category_id) : '',
                    keterangan: item.keterangan || 'asset',
                    lokasi_id: item.lokasi_id ? String(item.lokasi_id) : '',
                    jumlah_stok: item.jumlah_stok,
                    kondisi_saat_ini: item.kondisi_saat_ini,
                    status: item.status,
                    catatan: item.catatan || '',
                    frekuensi_maintenance: item.frekuensi_maintenance || 0,
                });
            } else {
                // Reset with proper initial values
                const initialLokasiId = auth.user.role === 'petugas' && auth.user.lokasi_tugas_id
                    ? String(auth.user.lokasi_tugas_id)
                    : '';

                setData({
                    kode: '',
                    nama: '',
                    merk: '',
                    category_id: '',
                    keterangan: 'asset',
                    lokasi_id: initialLokasiId,
                    jumlah_stok: 0,
                    kondisi_saat_ini: 'Baik',
                    status: 'tersedia',
                    catatan: '',
                    frekuensi_maintenance: 0,
                });
            }
            clearErrors();
        }
    }, [item, isOpen]);

    const { confirm } = useConfirmation();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const confirmed = await confirm({
            title: isEdit ? 'Konfirmasi Perubahan' : 'Konfirmasi Penyimpanan',
            description: `Apakah Anda yakin ingin ${isEdit ? 'mengubah' : 'menyimpan'} data ini? Perubahan akan tercatat dalam sistem.`,
            confirmText: isEdit ? 'Ya, Simpan Perubahan' : 'Ya, Simpan Data',
        });

        if (!confirmed) return;

        const options = {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                onClose();
            },
            onError: (errors: any) => {
                console.error('Sarpras form error:', errors);
            }
        };

        if (isEdit) {
            // Use post with _method: 'put' to support potential multipart/form-data if image is added back later,
            // or just to match common patterns. However, standard put() should work for JSON.
            // Let's use put() from useForm.
            put(route('sarpras.update', item.id), options);
        } else {
            post(route('sarpras.store'), options);
        }
    };

    const generateCode = () => {
        const year = new Date().getFullYear();
        const keteranganCode = data.keterangan === 'asset' ? 'AST' : 'CSB';
        const random = Math.floor(1000 + Math.random() * 9000);
        const newCode = `${keteranganCode}-${year}-${random}`;
        setData('kode', newCode);
    };


    return (
        <>
            <Dialog open={isOpen} onOpenChange={onClose}>
                <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{isEdit ? 'Edit Data Sarpras' : 'Tambah Sarpras Baru'}</DialogTitle>
                        <DialogDescription>
                            {isEdit ? 'Perbarui informasi sarana dan prasarana.' : 'Masukkan data sarana dan prasarana baru ke dalam sistem.'}
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Tabs defaultValue="identitas" className="w-full">
                            <TabsList className="grid w-full grid-cols-3">
                                <TabsTrigger value="identitas">Identitas</TabsTrigger>
                                <TabsTrigger value="inventarisasi">Inventarisasi</TabsTrigger>
                                <TabsTrigger value="penempatan">Penempatan</TabsTrigger>
                            </TabsList>

                            {/* Section 1: Identitas Barang */}
                            <TabsContent value="identitas" className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="nama">Nama Barang</Label>
                                    <Input
                                        id="nama"
                                        value={data.nama}
                                        onChange={(e) => setData('nama', e.target.value)}
                                        placeholder="Contoh: Laptop Asus ROG"
                                    />
                                    <InputError message={errors.nama} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="merk">Merk / Brand</Label>
                                    <Input
                                        id="merk"
                                        value={data.merk}
                                        onChange={(e) => setData('merk', e.target.value)}
                                        placeholder="Contoh: Asus, Dell, HP (kosongkan jika tidak ada)"
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Opsional. Kosongkan untuk item tanpa merk seperti ruangan.
                                    </p>
                                    <InputError message={errors.merk} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="keterangan">Jenis Barang</Label>
                                    <Select value={data.keterangan} onValueChange={(val: 'asset' | 'consumable') => setData('keterangan', val)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih Jenis Barang" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="asset">Asset (Aset Tetap)</SelectItem>
                                            <SelectItem value="consumable">Consumable (Barang Habis Pakai)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.keterangan} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="kategori">Kategori</Label>
                                    <Select value={data.category_id} onValueChange={(val) => setData('category_id', val)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih Kategori" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {categories.map((category) => (
                                                <SelectItem key={category.id} value={String(category.id)}>
                                                    {category.nama_kategori}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.category_id} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="catatan">Catatan / Spesifikasi</Label>
                                    <Textarea
                                        id="catatan"
                                        value={data.catatan}
                                        onChange={(e) => setData('catatan', e.target.value)}
                                        placeholder="Merk, Tipe, Spesifikasi, dll..."
                                    />
                                    <InputError message={errors.catatan} />
                                </div>
                            </TabsContent>

                            {/* Section 2: Inventarisasi */}
                            <TabsContent value="inventarisasi" className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="kode">Kode Barang</Label>
                                    <div className="flex gap-2">
                                        <Input
                                            id="kode"
                                            value={data.kode}
                                            onChange={(e) => setData('kode', e.target.value)}
                                            placeholder="CTH: ELE-2024-001"
                                            disabled={isEdit}
                                        />
                                        {!isEdit && (
                                            <Button type="button" variant="outline" onClick={generateCode}>
                                                Auto
                                            </Button>
                                        )}
                                    </div>
                                    <InputError message={errors.kode} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="stok">
                                        {isEdit ? 'Stok Saat Ini' : 'Jumlah Barang Awal'}
                                    </Label>
                                    <Input
                                        id="stok"
                                        type="number"
                                        min="0"
                                        value={data.jumlah_stok}
                                        onChange={(e) => setData('jumlah_stok', parseInt(e.target.value))}
                                        disabled={isEdit}
                                        className={isEdit ? 'bg-slate-100 text-slate-500' : ''}
                                    />
                                    {!isEdit && (
                                        <p className="text-xs text-muted-foreground">
                                            Akan membuat {data.jumlah_stok} unit dengan kode berurutan.
                                        </p>
                                    )}
                                    <InputError message={errors.jumlah_stok} />
                                </div>

                                {isEdit && (
                                    <div className="space-y-2">
                                        <Label htmlFor="tambah_stok">Tambah Stok (Opsional)</Label>
                                        <div className="flex items-center gap-2">
                                            <Input
                                                id="tambah_stok"
                                                type="number"
                                                min="0"
                                                value={(data as any).tambah_stok || 0}
                                                onChange={(e) => setData('tambah_stok', parseInt(e.target.value))}
                                                placeholder="0"
                                            />
                                            <div className="text-sm text-muted-foreground whitespace-nowrap">
                                                Unit Baru
                                            </div>
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            Masukkan jumlah unit baru yang ingin ditambahkan ke item ini.
                                        </p>
                                        <InputError message={(errors as any).tambah_stok} />
                                    </div>
                                )}

                                <div className="space-y-2">
                                    <Label htmlFor="frekuensi_maintenance">Frekuensi Maintenance (Hari)</Label>
                                    <Input
                                        id="frekuensi_maintenance"
                                        type="number"
                                        min="0"
                                        value={data.frekuensi_maintenance}
                                        onChange={(e) => setData('frekuensi_maintenance', parseInt(e.target.value) || 0)}
                                        placeholder="Contoh: 30 (untuk bulanan)"
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Angka ini menunjukkan berapa hari sekali item ini perlu dilakukan pemeliharaan rutin.
                                    </p>
                                    <InputError message={errors.frekuensi_maintenance} />
                                </div>
                            </TabsContent>

                            {/* Section 3: Penempatan & Kondisi */}
                            <TabsContent value="penempatan" className="space-y-4 pt-4">
                                <div className="space-y-2">
                                    <Label htmlFor="lokasi">Lokasi Penempatan</Label>
                                    {auth.user.role === 'petugas' ? (
                                        <Input
                                            value={locations.find(l => String(l.id) === String(auth.user.lokasi_tugas_id))?.nama_lokasi || 'Lokasi Tugas'}
                                            disabled
                                            className="bg-slate-100 text-slate-500"
                                        />
                                    ) : (
                                        <Select value={data.lokasi_id} onValueChange={(val) => setData('lokasi_id', val)}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Pilih Lokasi" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {locations.map((loc) => (
                                                    <SelectItem key={loc.id} value={String(loc.id)}>
                                                        {loc.nama_lokasi}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    )}
                                    <InputError message={errors.lokasi_id} />
                                </div>

                                <div className="space-y-2">
                                    <Label>Kondisi Fisik</Label>
                                    <div className="flex gap-4 p-1">
                                        {['Baik', 'Cacat', 'Rusak'].map((cond) => (
                                            <div key={cond} className="flex items-center space-x-2">
                                                <input
                                                    type="radio"
                                                    id={`cond-${cond}`}
                                                    name="kondisi"
                                                    value={cond}
                                                    checked={data.kondisi_saat_ini === cond}
                                                    onChange={(e) => setData('kondisi_saat_ini', e.target.value)}
                                                    className="aspect-square h-4 w-4 rounded-full border border-primary text-primary shadow focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                                />
                                                <Label htmlFor={`cond-${cond}`}>{cond}</Label>
                                            </div>
                                        ))}
                                    </div>
                                    <InputError message={errors.kondisi_saat_ini} />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="status">Status Aset</Label>
                                    <Select value={data.status} onValueChange={(val) => setData('status', val)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Pilih Status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="tersedia">Tersedia</SelectItem>
                                            <SelectItem value="dipinjam">Dipinjam</SelectItem>
                                            <SelectItem value="maintenance">Maintenance</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <InputError message={errors.status} />
                                </div>
                            </TabsContent>
                        </Tabs>

                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>
                                Batal
                            </Button>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Menyimpan...' : (isEdit ? 'Simpan Perubahan' : 'Simpan Data')}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

        </>
    );
}
