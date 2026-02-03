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
import { Textarea } from '@/components/ui/textarea';
import { useForm } from '@inertiajs/react';
import { useEffect } from 'react';
import InputError from '@/components/input-error';

interface Category {
    id: number;
    nama: string;
    deskripsi: string | null;
}

interface CategoryModalProps {
    isOpen: boolean;
    onClose: () => void;
    category: Category | null;
}

export default function CategoryModal({ isOpen, onClose, category }: CategoryModalProps) {
    const isEdit = !!category;

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        nama: '',
        deskripsi: '',
    });

    useEffect(() => {
        if (category) {
            setData({
                nama: category.nama,
                deskripsi: category.deskripsi || '',
            });
        } else {
            reset();
        }
        clearErrors();
    }, [category, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const options = {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                onClose();
            },
        };

        if (isEdit && category) {
            put(`/categories/${category.id}`, options);
        } else {
            post('/categories', options);
        }
    };

    const handleClose = (open: boolean) => {
        if (!open) {
            reset();
            clearErrors();
            onClose();
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{isEdit ? 'Edit Kategori' : 'Tambah Kategori'}</DialogTitle>
                    <DialogDescription>
                        {isEdit
                            ? 'Ubah detail kategori sarpras di sini.'
                            : 'Tambahkan kategori baru untuk pengelompokan sarpras.'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="nama">Nama Kategori</Label>
                        <Input
                            id="nama"
                            value={data.nama}
                            onChange={(e) => setData('nama', e.target.value)}
                            placeholder="Contoh: Elektronik, Furniture"
                            autoFocus
                        />
                        <InputError message={errors.nama} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="deskripsi">Deskripsi (Opsional)</Label>
                        <Textarea
                            id="deskripsi"
                            value={data.deskripsi}
                            onChange={(e) => setData('deskripsi', e.target.value)}
                            placeholder="Keterangan singkat tentang kategori ini..."
                            className="resize-none"
                        />
                        <InputError message={errors.deskripsi} />
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => handleClose(false)}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan...' : 'Simpan'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
