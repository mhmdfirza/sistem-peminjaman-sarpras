import { Head, Link, router, usePage } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Checkbox } from '@/components/ui/checkbox';
import { SharedData, User } from '@/types';
import { Edit, Loader2, Plus, Search, Trash2, KeyRound, Ban, CheckCircle2, MoreVertical, Upload, UserCheck, Eye, EyeOff, FileDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import AppLayout from '@/layouts/app-layout';
import { useConfirmation } from '@/context/confirmation-context';
import { useDebounce } from '@/hooks/use-debounce';
import { UserModal } from './components/user-modal';
import { ImportUserModal } from './components/import-user-modal';
import { PromoteUserModal } from './components/promote-user-modal';
import { Pagination } from '@/components/pagination';
import * as XLSX from 'xlsx';

// Mock interface for now, assuming standard Paginated structure
interface PaginatedUsers {
    data: User[];
    links: any[];
    current_page: number;
    last_page: number;
    total: number;
}

interface Props extends SharedData {
    users: PaginatedUsers;
    locations: Array<{ id: number; nama_lokasi: string }>;
    filters: {
        search?: string;
        role?: string;
        sort?: string;
        direction?: string;
    }
}

const PasswordCell = () => {
    return (
        <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-muted-foreground">
                ••••••••
            </span>
        </div>
    );
}

export default function UserManagement({ users, locations, filters }: Props) {
    const { toast } = useToast();
    const { confirm } = useConfirmation();
    const [search, setSearch] = useState(filters.search || '');
    const debouncedSearch = useDebounce(search, 500);
    const [roleFilter, setRoleFilter] = useState(filters.role || 'all');
    const [isImportModalOpen, setIsImportModalOpen] = useState(false);
    const [isPromoteModalOpen, setIsPromoteModalOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [selectedUsers, setSelectedUsers] = useState<number[]>([]);
    const [isSelectingAll, setIsSelectingAll] = useState(false);
    const [isBatchResetting, setIsBatchResetting] = useState(false);

    // Debounced Search Effect
    useEffect(() => {
        // Only trigger if search actually changed from URL filters
        if (debouncedSearch !== (filters.search || '')) {
            router.get(
                '/admin/users',
                { ...filters, search: debouncedSearch, page: 1 },
                { preserveState: true, replace: true, preserveScroll: true }
            );
        }
    }, [debouncedSearch]);

    const handleSearch = (term: string) => {
        setSearch(term);
    };

    const handleRoleFilter = (role: string) => {
        setRoleFilter(role);
        router.get(
            '/admin/users',
            { ...filters, role: role },
            { preserveState: true, replace: true }
        );
    };

    const handleDelete = async (user: User) => {
        const confirmed = await confirm({
            title: 'Delete User',
            description: `Are you sure you want to delete user ${user.username}?`,
            confirmText: 'Yes, Delete',
            variant: 'destructive',
        });

        if (confirmed) {
            router.delete(`/admin/users/${user.id}`, {
                data: { confirmed: true },
                onSuccess: () => {
                    toast({
                        title: "User deleted",
                        description: `User ${user.username} has been deleted successfully.`,
                    });
                }
            });
        }
    };

    const handleResetPassword = async (user: User) => {
        const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
        const length = 12;
        let password = "";
        for (let i = 0; i < length; i++) {
            password += chars.charAt(Math.floor(Math.random() * chars.length));
        }

        const confirmed = await confirm({
            title: 'Reset Password',
            description: `Reset password for ${user.username}? A new random password will be generated.`,
            confirmText: 'Yes, Reset',
            variant: 'destructive',
        });

        if (confirmed) {
            router.post(`/admin/users/${user.id}/reset-password`, {
                _method: 'put',
                password: password,
                confirmed: true
            }, {
                forceFormData: true,
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    alert(`Password for ${user.username} has been reset to:\n\n${password}\n\nPlease save this password.`);
                    toast({
                        title: "Password Reset",
                        description: `Password for ${user.username} has been reset.`,
                    });
                }
            })
        }
    }

    const toggleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedUsers(users.data.map(u => u.id));
        } else {
            setSelectedUsers([]);
        }
    };

    const toggleSelectUser = (userId: number, checked: boolean) => {
        if (checked) {
            setSelectedUsers(prev => [...prev, userId]);
        } else {
            setSelectedUsers(prev => prev.filter(id => id !== userId));
        }
    };

    /**
     * Select ALL records in database (across all pages)
     * Fetches only IDs from backend for efficiency
     */
    const handleSelectAllRecords = async () => {
        setIsSelectingAll(true);
        try {
            const response = await fetch(
                `/admin/users/all-ids?${new URLSearchParams(filters as any).toString()}`,
                {
                    headers: {
                        'Accept': 'application/json',
                    },
                }
            );

            if (response.ok) {
                const data = await response.json();
                setSelectedUsers(data.ids);
                toast({
                    title: "Berhasil!",
                    description: `${data.count} user telah dipilih (semua record di database).`,
                });
            } else {
                throw new Error('Failed to fetch user IDs');
            }
        } catch (error) {
            toast({
                title: "Error",
                description: "Gagal memuat semua user IDs.",
                variant: "destructive",
            });
        } finally {
            setIsSelectingAll(false);
        }
    };

    /**
     * Batch Reset Password for selected users
     * Generates new passwords and exports them to Excel
     */
    const handleBatchResetPassword = async () => {
        if (selectedUsers.length === 0) return;

        const confirmed = await confirm({
            title: 'Batch Password Reset',
            description: `Are you sure you want to reset passwords for ${selectedUsers.length} user(s)? New passwords will be generated and exported to Excel. This action cannot be undone.`,
            confirmText: 'Yes, Reset All',
            variant: 'destructive',
        });

        if (!confirmed) return;

        setIsBatchResetting(true);
        try {
            const response = await fetch('/admin/users/batch-reset-password', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({
                    user_ids: selectedUsers,
                    confirmed: true,
                }),
            });

            if (response.ok) {
                const data = await response.json();

                // Export credentials to Excel
                const ws = XLSX.utils.json_to_sheet(
                    data.credentials.map((cred: any) => ({
                        ID: cred.id,
                        Name: cred.name,
                        Username: cred.username,
                        Email: cred.email || '-',
                        'New Password': cred.password,
                    }))
                );
                const wb = XLSX.utils.book_new();
                XLSX.utils.book_append_sheet(wb, ws, 'New Passwords');
                XLSX.writeFile(wb, `reset_passwords_${Date.now()}.xlsx`);

                toast({
                    title: "Success!",
                    description: `${data.credentials.length} passwords reset. Credentials exported to Excel.`,
                });

                // Clear selection after successful reset
                setSelectedUsers([]);

                // Refresh page data
                router.reload();
            } else {
                throw new Error('Failed to reset passwords');
            }
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to reset passwords. Please try again.",
                variant: "destructive",
            });
        } finally {
            setIsBatchResetting(false);
        }
    };

    const handleExport = () => {
        if (selectedUsers.length === 0) return;

        const usersToExport = users.data.filter(u => selectedUsers.includes(u.id)).map(user => ({
            ID: user.id,
            Name: user.name,
            Username: user.username,
            Email: user.email,
            Role: user.role,
            Status: user.status || 'active',
            Created_At: user.created_at,
        }));

        const ws = XLSX.utils.json_to_sheet(usersToExport);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Users");
        XLSX.writeFile(wb, "users_export.xlsx");

        toast({
            title: "Export Successful",
            description: `${usersToExport.length} users exported to Excel.`,
        });

        setSelectedUsers([]);
    };

    const breadcrumbs = [
        {
            title: 'Dashboard',
            href: '/dashboard',
        },
        {
            title: 'Manajemen User',
            href: '/admin/users',
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manajemen User" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4 md:p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Manajemen User</h1>
                        <p className="text-muted-foreground">
                            Kelola akun pengguna, role, dan status akses sistem.
                        </p>
                    </div>
                </div>

                <Card className="border-slate-200 shadow-sm">
                    <CardHeader className="pb-3">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <CardTitle className="text-base font-medium">Data Pengguna ({users.total})</CardTitle>
                            <div className="flex flex-wrap gap-2 items-center">
                                {/* Batch Actions */}
                                {selectedUsers.length > 0 && (
                                    <>
                                        <Button variant="outline" size="sm" onClick={handleExport} className="h-9">
                                            <FileDown className="mr-2 h-4 w-4" />
                                            Export ({selectedUsers.length})
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setSelectedUsers([])}
                                            className="h-9"
                                        >
                                            Clear Selection
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={handleBatchResetPassword}
                                            disabled={isBatchResetting}
                                            className="h-9"
                                        >
                                            {isBatchResetting ? (
                                                <>
                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                    Resetting...
                                                </>
                                            ) : (
                                                <>
                                                    <KeyRound className="mr-2 h-4 w-4" />
                                                    Generate Password
                                                </>
                                            )}
                                        </Button>
                                    </>
                                )}

                                {/* Select All Records Button */}
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={handleSelectAllRecords}
                                    disabled={isSelectingAll}
                                    className="h-9"
                                >
                                    {isSelectingAll ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Loading...
                                        </>
                                    ) : (
                                        <>
                                            <CheckCircle2 className="mr-2 h-4 w-4" />
                                            Select All
                                        </>
                                    )}
                                </Button>

                                <div className="flex gap-2 ml-auto sm:ml-0">
                                    <Button variant="outline" size="sm" className="h-9" onClick={() => {
                                        setSelectedUser(null);
                                        setIsModalOpen(true);
                                    }}>
                                        <Plus className="mr-2 h-4 w-4" />
                                        Manual
                                    </Button>
                                    <Button size="sm" className="h-9" onClick={() => setIsImportModalOpen(true)}>
                                        <Upload className="mr-2 h-4 w-4" />
                                        Import
                                    </Button>
                                </div>
                            </div>
                        </div>
                        <div className="pt-2 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center w-full sm:w-auto">
                                <div className="relative w-full sm:w-[250px]">
                                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        placeholder="Cari user (nama, username)..."
                                        className="pl-8 w-full"
                                        value={search}
                                        onChange={(e) => handleSearch(e.target.value)}
                                    />
                                </div>
                                <Select value={roleFilter} onValueChange={handleRoleFilter}>
                                    <SelectTrigger className="w-full sm:w-[150px]">
                                        <SelectValue placeholder="Role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Role</SelectItem>
                                        <SelectItem value="admin">Admin</SelectItem>
                                        <SelectItem value="petugas">Petugas</SelectItem>
                                        <SelectItem value="user">User</SelectItem>
                                        <SelectItem value="guru">Guru</SelectItem>
                                        <SelectItem value="murid">Murid</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-md border overflow-x-auto">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead className="w-[40px]">
                                            <Checkbox
                                                checked={users.data.length > 0 && selectedUsers.length === users.data.length}
                                                onCheckedChange={(checked) => toggleSelectAll(!!checked)}
                                                aria-label="Select all"
                                            />
                                        </TableHead>
                                        <TableHead>Info User</TableHead>
                                        <TableHead>Password</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Terdaftar</TableHead>
                                        <TableHead className="text-right">Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {users.data.length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                                                Tidak ada user ditemukan.
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        users.data.map((user) => (
                                            <TableRow key={user.id} data-state={selectedUsers.includes(user.id) && "selected"}>
                                                <TableCell>
                                                    <Checkbox
                                                        checked={selectedUsers.includes(user.id)}
                                                        onCheckedChange={(checked) => toggleSelectUser(user.id, !!checked)}
                                                        aria-label={`Select user ${user.username}`}
                                                    />
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex flex-col">
                                                        <span className="font-semibold text-slate-900">{user.name}</span>
                                                        <span className="text-xs text-muted-foreground">{user.email || '-'}</span>
                                                        <span className="text-xs text-muted-foreground font-mono">{user.username} {user.kelas ? `(${user.kelas})` : ''}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <PasswordCell />
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant={
                                                            user.role === 'admin'
                                                                ? 'default'
                                                                : user.role === 'petugas'
                                                                    ? 'secondary'
                                                                    : 'outline'
                                                        }
                                                        className="capitalize"
                                                    >
                                                        {user.role}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant="outline"
                                                        className={
                                                            user.status === 'active'
                                                                ? 'bg-green-50 text-green-700 border-green-200'
                                                                : 'bg-red-50 text-red-700 border-red-200'
                                                        }
                                                    >
                                                        {user.status || 'Active'}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-muted-foreground text-sm">
                                                    {new Date(user.created_at).toLocaleDateString()}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                                                <MoreVertical className="h-4 w-4" />
                                                                <span className="sr-only">Open menu</span>
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                                                            <DropdownMenuItem onClick={() => {
                                                                setSelectedUser(user);
                                                                setIsModalOpen(true);
                                                            }}>
                                                                <Edit className="mr-2 h-4 w-4" />
                                                                Edit Data
                                                            </DropdownMenuItem>

                                                            {user.role === 'guru' && (
                                                                <DropdownMenuItem onClick={() => {
                                                                    setSelectedUser(user);
                                                                    setIsPromoteModalOpen(true);
                                                                }}>
                                                                    <UserCheck className="mr-2 h-4 w-4" />
                                                                    Jadikan Petugas
                                                                </DropdownMenuItem>
                                                            )}

                                                            <DropdownMenuItem onClick={() => handleResetPassword(user)}>
                                                                <KeyRound className="mr-2 h-4 w-4" />
                                                                Reset Password
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem
                                                                onClick={() => handleDelete(user)}
                                                                className="text-red-600 focus:text-red-600"
                                                            >
                                                                <Trash2 className="mr-2 h-4 w-4" />
                                                                Hapus User
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    )}
                                </TableBody>
                            </Table>

                            {/* Pagination */}
                            <Pagination
                                currentPage={users.current_page}
                                lastPage={users.last_page}
                                total={users.total}
                                perPage={10}
                                onPageChange={(page) => router.get('/admin/users', { ...filters, page })}
                            />
                        </div>
                    </CardContent>
                </Card>
            </div>

            <UserModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setSelectedUser(null);
                }}
                user={selectedUser}
                locations={locations}
            />

            <ImportUserModal
                isOpen={isImportModalOpen}
                onClose={() => setIsImportModalOpen(false)}
            />

            <PromoteUserModal
                isOpen={isPromoteModalOpen}
                onClose={() => {
                    setIsPromoteModalOpen(false);
                    setSelectedUser(null);
                }}
                user={selectedUser}
                locations={locations}
            />
        </AppLayout>
    );
}
