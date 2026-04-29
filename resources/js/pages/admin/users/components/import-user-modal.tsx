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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { useConfirmation } from '@/context/confirmation-context';

interface ImportUserModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function ImportUserModal({ isOpen, onClose }: ImportUserModalProps) {
    const { confirm } = useConfirmation();
    const { data, setData, post, processing, errors, reset, transform } = useForm<{ file: File | null; confirmed?: boolean }>({
        file: null,
    });
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    // Add confirmed flag to all requests
    transform((data) => ({
        ...data,
        confirmed: true,
    }));

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();

        const confirmed = await confirm({
            title: 'Konfirmasi Import User',
            description: `Apakah Anda yakin ingin mengimport data user dari file ini? Pastikan format file sesuai.`,
            confirmText: 'Ya, Import',
        });

        if (!confirmed) return;

        post(route('users.import'), {
            onSuccess: () => {
                reset();
                setSuccessMessage('Users imported successfully. Credentials file download should start.');
                // Note: The download is handled by the browser responding to the file stream.
                // You might need to close the modal after a slight delay or let user close it.
                setTimeout(() => {
                    onClose();
                    setSuccessMessage(null);
                }, 2000);
            },
            forceFormData: true,
        });
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Import Users</DialogTitle>
                    <DialogDescription>
                        Upload file Excel (.xlsx) atau CSV untuk menambahkan user secara massal.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="grid gap-4 py-4">
                    <div className="grid w-full max-w-sm items-center gap-1.5">
                        <Label htmlFor="file">File excel/csv</Label>
                        <Input
                            id="file"
                            type="file"
                            accept=".csv, .xlsx, .xls"
                            onChange={(e) => setData('file', e.target.files ? e.target.files[0] : null)}
                        />
                        {errors.file && <InputError message={errors.file} className="mt-1" />}
                    </div>

                    <div className="text-sm text-muted-foreground bg-gray-50 p-3 rounded-md">
                        <p className="font-semibold mb-1">Format Kolom:</p>
                        <ul className="list-disc pl-4 space-y-1">
                            <li>nisn / nis (Username)</li>
                            <li>nama / nama_lengkap</li>
                            <li>kelas (Jika diisi = Murid, Kosong = Guru)</li>
                        </ul>
                    </div>

                    {successMessage && (
                        <div className="text-green-600 text-sm font-medium">
                            {successMessage}
                        </div>
                    )}

                    <DialogFooter>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Importing...' : 'Import'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
