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
import { useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import InputError from '@/components/input-error';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useConfirmation } from '@/context/confirmation-context';

interface Department {
    id: number;
    nama_departemen: string;
}

interface Location {
    id: number;
    nama_lokasi: string;
    departemen_id: number;
    jam_operasional_buka: string | null;
    jam_operasional_tutup: string | null;
    durasi_pinjam_max_hari: number | null;
}

interface LocationModalProps {
    isOpen: boolean;
    onClose: () => void;
    location: Location | null;
    departments: Department[];
}

export default function LocationModal({ isOpen, onClose, location, departments }: LocationModalProps) {
    const isEdit = !!location;
    const { confirm } = useConfirmation();

    const { data, setData, post, put, processing, errors, reset, clearErrors, transform } = useForm({
        nama_lokasi: '',
        departemen_id: '',
        jam_operasional_buka: '',
        jam_operasional_tutup: '',
        durasi_pinjam_max_hari: '',
    });

    // Add confirmed flag to all requests
    transform((data) => ({
        ...data,
        confirmed: true,
    }));

    useEffect(() => {
        if (location) {
            setData({
                nama_lokasi: location.nama_lokasi,
                departemen_id: location.departemen_id.toString(),
                jam_operasional_buka: location.jam_operasional_buka ? location.jam_operasional_buka.substring(0, 5) : '',
                jam_operasional_tutup: location.jam_operasional_tutup ? location.jam_operasional_tutup.substring(0, 5) : '',
                durasi_pinjam_max_hari: location.durasi_pinjam_max_hari ? location.durasi_pinjam_max_hari.toString() : '',
            });
        } else {
            reset();
        }
        clearErrors();
    }, [location, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const confirmed = await confirm({
            title: isEdit ? 'Konfirmasi Perubahan' : 'Konfirmasi Penyimpanan',
            description: `Apakah Anda yakin ingin ${isEdit ? 'mengubah' : 'menyimpan'} data lokasi ini?`,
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
                console.error('Location form error:', errors);
            }
        };

        if (isEdit && location) {
            put(route('locations.update', location.id), options);
        } else {
            post(route('locations.store'), options);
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
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>{isEdit ? 'Edit Lokasi' : 'Tambah Lokasi'}</DialogTitle>
                    <DialogDescription>
                        {isEdit
                            ? 'Ubah detail lokasi sarpras di sini.'
                            : 'Tambahkan lokasi baru untuk penempatan sarpras.'}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="departemen_id">Departemen</Label>
                        <Select
                            value={data.departemen_id}
                            onValueChange={(value) => setData('departemen_id', value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih Departemen" />
                            </SelectTrigger>
                            <SelectContent>
                                {departments.map((dept) => (
                                    <SelectItem key={dept.id} value={dept.id.toString()}>
                                        {dept.nama_departemen}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <InputError message={errors.departemen_id} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="nama_lokasi">Nama Lokasi</Label>
                        <Input
                            id="nama_lokasi"
                            value={data.nama_lokasi}
                            onChange={(e) => setData('nama_lokasi', e.target.value)}
                            placeholder="Contoh: Ruang Lab Komputer 1"
                        />
                        <InputError message={errors.nama_lokasi} />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="jam_operasional_buka">Jam Buka</Label>
                            <Input
                                id="jam_operasional_buka"
                                type="time"
                                value={data.jam_operasional_buka}
                                onChange={(e) => setData('jam_operasional_buka', e.target.value)}
                            />
                            <InputError message={errors.jam_operasional_buka} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="jam_operasional_tutup">Jam Tutup</Label>
                            <Input
                                id="jam_operasional_tutup"
                                type="time"
                                value={data.jam_operasional_tutup}
                                onChange={(e) => setData('jam_operasional_tutup', e.target.value)}
                            />
                            <InputError message={errors.jam_operasional_tutup} />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="durasi_pinjam_max_hari">Max Durasi Pinjam (Hari)</Label>
                        <Input
                            id="durasi_pinjam_max_hari"
                            type="number"
                            min="1"
                            value={data.durasi_pinjam_max_hari}
                            onChange={(e) => setData('durasi_pinjam_max_hari', e.target.value)}
                            placeholder="Opsional, default sistem"
                        />
                        <InputError message={errors.durasi_pinjam_max_hari} />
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
