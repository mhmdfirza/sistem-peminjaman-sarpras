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

// Helper types
interface Location {
    id: number;
    nama_lokasi: string;
}

interface ItemModalProps {
    isOpen: boolean;
    onClose: () => void;
    item?: any; // If detailed type available use it, else any
    locations: Location[];
}

export default function ItemModal({ isOpen, onClose, item, locations }: ItemModalProps) {
    const isEdit = !!item;

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        kode: '',
        nama: '',
        kategori: '',
        lokasi_id: '',
        jumlah_stok: 0,
        kondisi_saat_ini: 'Baik',
        status: 'tersedia',
        catatan: '',
        image: null as File | null,
    });

    const [preview, setPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (item) {
            setData({
                kode: item.kode,
                nama: item.nama,
                kategori: item.kategori,
                lokasi_id: String(item.lokasi_id),
                jumlah_stok: item.jumlah_stok,
                kondisi_saat_ini: item.kondisi_saat_ini,
                status: item.status,
                catatan: item.catatan || '',
                image: null,
            });
            // Show existing image from server if available (assuming generic public/storage path)
            if (item.image) {
                setPreview(`/storage/${item.image}`);
            } else {
                setPreview(null);
            }
        } else {
            reset();
            setPreview(null);
        }
        clearErrors();
    }, [item, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEdit) {
            router.post(`/sarpras/${item.id}`, {
                _method: 'put',
                ...data,
            }, {
                onSuccess: () => onClose(),
            });
        } else {
            post('/sarpras', {
                onSuccess: () => onClose(),
            });
        }
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('image', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const generateCode = () => {
        const year = new Date().getFullYear();
        const categoryCode = data.kategori ? data.kategori.substring(0, 3).toUpperCase() : 'INV';
        const random = Math.floor(1000 + Math.random() * 9000);
        const newCode = `${categoryCode}-${year}-${random}`;
        setData('kode', newCode);
    };

    return (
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
                                <Label htmlFor="kategori">Kategori</Label>
                                <Select value={data.kategori} onValueChange={(val) => setData('kategori', val)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih Kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Elektronik">Elektronik</SelectItem>
                                        <SelectItem value="Furniture">Furniture</SelectItem>
                                        <SelectItem value="Alat Kebersihan">Alat Kebersihan</SelectItem>
                                        <SelectItem value="Perlengkapan Kelas">Perlengkapan Kelas</SelectItem>
                                        <SelectItem value="Lainnya">Lainnya</SelectItem>
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.kategori} />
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
                                <Label htmlFor="stok">Jumlah Barang</Label>
                                <Input
                                    id="stok"
                                    type="number"
                                    min="1"
                                    value={data.jumlah_stok}
                                    onChange={(e) => setData('jumlah_stok', parseInt(e.target.value))}
                                />
                                <p className="text-xs text-muted-foreground">
                                    Gunakan jumlah 1 untuk Aset Tetap bernilai tinggi.
                                </p>
                                <InputError message={errors.jumlah_stok} />
                            </div>
                        </TabsContent>

                        {/* Section 3: Penempatan & Kondisi */}
                        <TabsContent value="penempatan" className="space-y-4 pt-4">
                            <div className="space-y-2">
                                <Label htmlFor="lokasi">Lokasi Penempatan</Label>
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

                            <div className="space-y-2">
                                <Label htmlFor="image">Foto Barang</Label>
                                <div className="flex items-center gap-4">
                                    <Input
                                        id="image"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        ref={fileInputRef}
                                        className="cursor-pointer text-sm"
                                    />
                                    {preview && (
                                        <img
                                            src={preview}
                                            alt="Preview"
                                            className="h-10 w-10 rounded object-cover border"
                                        />
                                    )}
                                </div>
                                <InputError message={errors.image} />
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
    );
}
