import { useForm } from '@inertiajs/react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import InputError from '@/components/input-error';
import { type User } from '@/types';
import { useConfirmation } from '@/context/confirmation-context';

interface PromoteUserModalProps {
    isOpen: boolean;
    onClose: () => void;
    user: User | null;
    locations: Array<{ id: number; nama_lokasi: string }>;
}

export function PromoteUserModal({ isOpen, onClose, user, locations }: PromoteUserModalProps) {
    const { confirm } = useConfirmation();
    const { data, setData, post, processing, errors, reset, transform } = useForm({
        lokasi_tugas_id: '',
    });

    // Add confirmed flag to all requests
    transform((data) => ({
        ...data,
        confirmed: true,
    }));

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        const confirmed = await confirm({
            title: 'Konfirmasi Promosi User',
            description: `Apakah Anda yakin ingin menjadikan "${user.name}" sebagai Petugas?`,
            confirmText: 'Ya, Promosikan',
        });

        if (!confirmed) return;

        post(route('users.promote', user.id), {
            preserveState: true,
            preserveScroll: true,
            onSuccess: () => {
                reset();
                onClose();
            },
        });
    };

    if (!user) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Promote to Petugas</DialogTitle>
                    <DialogDescription>
                        Jadikan <strong>{user.name}</strong> sebagai Petugas dan tetapkan lokasi tugas.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="lokasi_tugas_id" className="text-right">
                            Lokasi Tugas
                        </Label>
                        <Select
                            value={data.lokasi_tugas_id}
                            onValueChange={(val) => setData('lokasi_tugas_id', val)}
                        >
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Pilih Lokasi Tugas" />
                            </SelectTrigger>
                            <SelectContent>
                                {locations.map((location) => (
                                    <SelectItem key={location.id} value={location.id.toString()}>
                                        {location.nama_lokasi}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {errors.lokasi_tugas_id && <InputError message={errors.lokasi_tugas_id} className="mt-1 col-start-2 col-span-3" />}
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="secondary" onClick={onClose}>
                            Batal
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan...' : 'Promote'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
