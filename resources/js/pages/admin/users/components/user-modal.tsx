import { useEffect } from 'react';
import { useForm, router } from '@inertiajs/react';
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

interface UserModalProps {
    isOpen: boolean;
    onClose: () => void;
    user: User | null;
    locations: Array<{ id: number; nama_lokasi: string }>;
}

export function UserModal({ isOpen, onClose, user, locations }: UserModalProps) {
    const { confirm } = useConfirmation();
    const { data, setData, post, put, processing, errors, reset, transform, setError, clearErrors } = useForm({
        name: '',
        username: '',
        email: '',
        role: 'user',
        status: 'active',
        lokasi_tugas_id: '',
        password: '',
        password_confirmation: '',
        keterangan: '',
    });

    // Add confirmed flag to all requests
    transform((data) => ({
        ...data,
        confirmed: true,
    }));

    useEffect(() => {
        if (user) {
            setData({
                name: user.name,
                username: user.username,
                email: user.email,
                role: user.role,
                status: user.status as string || 'active',
                lokasi_tugas_id: user.lokasi_tugas_id?.toString() || '',
                password: '',
                password_confirmation: '',
                keterangan: '',
            });
        } else {
            reset();
        }
    }, [user, isOpen]);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        clearErrors();

        // Frontend Validation for Password
        if (!user) {
            // Create mode: password is required
            if (!data.password) {
                setError('password', 'Password is required.');
                return;
            }
        }

        // Apply password rules if a password is being set (Create Mode OR Edit Mode with input)
        if (data.password) {
            if (data.password.length < 8) {
                setError('password', 'Password must be at least 8 characters.');
                return;
            }
            if (data.password !== data.password_confirmation) {
                setError('password_confirmation', 'The password confirmation does not match.');
                return;
            }
        }

        const confirmed = await confirm({
            title: user ? 'Konfirmasi Perubahan' : 'Konfirmasi Penyimpanan',
            description: `Apakah Anda yakin ingin ${user ? 'mengubah' : 'menyimpan'} data user ini?`,
            confirmText: user ? 'Ya, Simpan Perubahan' : 'Ya, Simpan',
        });

        if (!confirmed) return;

        if (user) {
            router.post(`/admin/users/${user.id}`, {
                _method: 'put',
                ...data,
                confirmed: true
            }, {
                forceFormData: true,
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    reset();
                    onClose();
                },
                onError: (errors: any) => {
                    console.error('Update user error:', errors);
                }
            });
        } else {
            post('/admin/users', {
                forceFormData: true,
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    reset();
                    onClose();
                },
                onError: (errors: any) => {
                    console.error('Create user error:', errors);
                }
            });
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{user ? 'Edit User' : 'Tambah User'}</DialogTitle>
                    <DialogDescription>
                        {user
                            ? 'Ubah informasi pengguna di sini.'
                            : 'Tambahkan pengguna baru ke sistem.'}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={submit} className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">
                            Nama
                        </Label>
                        <div className="col-span-3">
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="col-span-3"
                            />
                            {errors.name && <InputError message={errors.name} className="mt-1" />}
                        </div>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="username" className="text-right">
                            NIP/NISN
                        </Label>
                        <div className="col-span-3">
                            <Input
                                id="username"
                                value={data.username}
                                onChange={(e) => setData('username', e.target.value)}
                                className="col-span-3"
                            />
                            {errors.username && <InputError message={errors.username} className="mt-1" />}
                        </div>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="email" className="text-right">
                            Email
                        </Label>
                        <div className="col-span-3">
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="col-span-3"
                            />
                            {errors.email && <InputError message={errors.email} className="mt-1" />}
                        </div>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="role" className="text-right">
                            Role
                        </Label>
                        <Select
                            value={data.role}
                            onValueChange={(val) => setData('role', val)}
                        >
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Pilih Role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="admin">Admin</SelectItem>
                                <SelectItem value="petugas">Petugas</SelectItem>
                                <SelectItem value="guru">Guru</SelectItem>
                                <SelectItem value="murid">Murid</SelectItem>
                                <SelectItem value="user">User</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.role && <InputError message={errors.role} className="mt-1 col-start-2 col-span-3" />}
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="status" className="text-right">
                            Status
                        </Label>
                        <Select
                            value={data.status}
                            onValueChange={(val) => setData('status', val)}
                        >
                            <SelectTrigger className="col-span-3">
                                <SelectValue placeholder="Pilih Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="active">Aktif</SelectItem>
                                <SelectItem value="inactive">Nonaktif</SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.status && <InputError message={errors.status} className="mt-1 col-start-2 col-span-3" />}
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="lokasi_tugas_id" className="text-right">
                            Lokasi Tugas
                        </Label>
                        {['petugas', 'guru', 'murid'].includes(data.role) && (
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
                        )}
                        {errors.lokasi_tugas_id && <InputError message={errors.lokasi_tugas_id} className="mt-1 col-start-2 col-span-3" />}
                    </div>
                    {!user && (
                        <>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="password" className="text-right">
                                    Password
                                </Label>
                                <div className="col-span-3 flex gap-2">
                                    <div className="relative w-full">
                                        <Input
                                            id="password"
                                            type="text"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            className="w-full"
                                            placeholder="Minimal 8 karakter"
                                        />
                                    </div>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => {
                                            const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
                                            const length = 12;
                                            let password = "";
                                            for (let i = 0; i < length; i++) {
                                                password += chars.charAt(Math.floor(Math.random() * chars.length));
                                            }
                                            // Using object spread ensures compatibility if callback isn't supported
                                            setData({
                                                ...data,
                                                password: password,
                                                password_confirmation: password
                                            });
                                        }}
                                    >
                                        Generate
                                    </Button>
                                    {errors.password && <InputError message={errors.password} className="mt-1" />}
                                </div>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="password_confirmation" className="text-right">
                                    Konfirmasi Password
                                </Label>
                                <div className="col-span-3">
                                    <Input
                                        id="password_confirmation"
                                        type="text"
                                        value={data.password_confirmation}
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        className="col-span-3"
                                        placeholder="Ulangi password"
                                    />
                                    {errors.password_confirmation && <InputError message={errors.password_confirmation} className="mt-1" />}
                                </div>
                            </div>
                        </>
                    )}
                    <DialogFooter>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Menyimpan...' : 'Simpan'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
