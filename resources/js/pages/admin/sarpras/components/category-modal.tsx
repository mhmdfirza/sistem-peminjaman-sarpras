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
import { useEffect, useState } from 'react';
import InputError from '@/components/input-error';
import { useConfirmation } from '@/context/confirmation-context';

interface Category {
    id: number;
    nama_kategori: string;
    deskripsi: string | null;
}

interface CategoryModalProps {
    isOpen: boolean;
    onClose: () => void;
    category: Category | null;
}

export default function CategoryModal({ isOpen, onClose, category }: CategoryModalProps) {
    const isEdit = !!category;
    const { confirm } = useConfirmation();

    const { data, setData, post, put, processing, errors, reset, clearErrors, transform } = useForm({
        nama_kategori: '',
        deskripsi: '',
    });

    // Add confirmed flag to all requests
    transform((data) => ({
        ...data,
        confirmed: true,
    }));

    useEffect(() => {
        if (category) {
            setData({
                nama_kategori: category.nama_kategori,
                deskripsi: category.deskripsi || '',
            });
        } else {
            reset();
        }
        clearErrors();
    }, [category, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const confirmed = await confirm({
            title: isEdit ? 'Konfirmasi Perubahan' : 'Konfirmasi Penyimpanan',
            description: `Apakah Anda yakin ingin ${isEdit ? 'mengubah' : 'menyimpan'} data kategori ini?`,
            confirmText: isEdit ? 'Ya, Simpan Perubahan' : 'Ya, Simpan Data',
        });

        if (!confirmed) return;

        const options = {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                reset();
                onClose();
            },
            onError: (errors: any) => {
                console.error('Category form error:', errors);
            }
        };

        if (isEdit && category) {
            put(route('categories.update', category.id), options);
        } else {
            post(route('categories.store'), options);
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
                        <Label htmlFor="nama_kategori">Nama Kategori</Label>
                        <Input
                            id="nama_kategori"
                            value={data.nama_kategori}
                            onChange={(e) => setData('nama_kategori', e.target.value)}
                            placeholder="Contoh: Elektronik, Furniture"
                            autoFocus
                        />
                        <InputError message={errors.nama_kategori} />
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
