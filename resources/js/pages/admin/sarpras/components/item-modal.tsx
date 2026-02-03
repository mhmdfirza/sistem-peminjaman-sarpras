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
import { Textarea } from '@/components/ui/textarea';
import { useForm } from '@inertiajs/react';
import { useRef, useState, useEffect } from 'react';
import InputError from '@/components/input-error';
import { router } from '@inertiajs/react';

// Helper types
interface Location {
    id: number;
    nama: string;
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

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>{isEdit ? 'Edit Data Sarpras' : 'Tambah Sarpras Baru'}</DialogTitle>
                    <DialogDescription>
                        {isEdit ? 'Perbarui informasi sarana dan prasarana.' : 'Masukkan data sarana dan prasarana baru ke dalam sistem.'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="kode">Kode Barang</Label>
                            <Input
                                id="kode"
                                value={data.kode}
                                onChange={(e) => setData('kode', e.target.value)}
                                placeholder="CTH: PR-001"
                                disabled={isEdit} // Should code be editable? Usually restricted but maybe allowed. keeping disabled for now if unique logic is strict.
                            />
                            <InputError message={errors.kode} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="nama">Nama Barang</Label>
                            <Input
                                id="nama"
                                value={data.nama}
                                onChange={(e) => setData('nama', e.target.value)}
                                placeholder="Nama Sarpras"
                            />
                            <InputError message={errors.nama} />
                        </div>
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
                                className="cursor-pointer"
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

                    <div className="grid grid-cols-2 gap-4">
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
                            <Label htmlFor="lokasi">Lokasi</Label>
                            <Select value={data.lokasi_id} onValueChange={(val) => setData('lokasi_id', val)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Pilih Lokasi" />
                                </SelectTrigger>
                                <SelectContent>
                                    {locations.map((loc) => (
                                        <SelectItem key={loc.id} value={String(loc.id)}>
                                            {loc.nama}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <InputError message={errors.lokasi_id} />
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="stok">Stok</Label>
                            <Input
                                id="stok"
                                type="number"
                                min="0"
                                value={data.jumlah_stok}
                                onChange={(e) => setData('jumlah_stok', parseInt(e.target.value))}
                            />
                            <InputError message={errors.jumlah_stok} />
                        </div>
                        <div className="space-y-2 col-span-2">
                            <Label htmlFor="kondisi">Kondisi</Label>
                            <Select value={data.kondisi_saat_ini} onValueChange={(val) => setData('kondisi_saat_ini', val)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Pilih Kondisi" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Baik">Baik</SelectItem>
                                    <SelectItem value="Cacat">Cacat</SelectItem>
                                    <SelectItem value="Rusak">Rusak</SelectItem>
                                </SelectContent>
                            </Select>
                            <InputError message={errors.kondisi_saat_ini} />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="status">Status</Label>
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
                        <Label htmlFor="catatan">Catatan (Optional)</Label>
                        <Textarea
                            id="catatan"
                            value={data.catatan}
                            onChange={(e) => setData('catatan', e.target.value)}
                            placeholder="Keterangan tambahan..."
                        />
                        <InputError message={errors.catatan} />
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan...' : (isEdit ? 'Simpan Perubahan' : 'Tambah Data')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
