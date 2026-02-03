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
import { SharedData, User } from '@/types';
import { Edit, Loader2, MoreHorizontal, Plus, Search, Trash2, KeyRound, Ban, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import AppLayout from '@/layouts/app-layout';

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
    filters: {
        search?: string;
        role?: string;
        sort?: string;
        direction?: string;
    }
}

export default function UserManagement({ users, filters }: Props) {
    const { toast } = useToast();
    const [search, setSearch] = useState(filters.search || '');
    const [roleFilter, setRoleFilter] = useState(filters.role || 'all');
    const [isProcessing, setIsProcessing] = useState(false);

    // Debounce search could be added here, but for simplicity relying on enter key or simple effect
    const handleSearch = (term: string) => {
        setSearch(term);
        router.get(
            '/users',
            { ...filters, search: term },
            { preserveState: true, replace: true }
        );
    };

    const handleRoleFilter = (role: string) => {
        setRoleFilter(role);
        router.get(
            '/users',
            { ...filters, role: role },
            { preserveState: true, replace: true }
        );
    };

    const handleDelete = (user: User) => {
        if (confirm(`Are you sure you want to delete user ${user.username}?`)) {
            router.delete(`/users/${user.id}`, {
                onSuccess: () => {
                    toast({
                        title: "User deleted",
                        description: `User ${user.username} has been deleted successfully.`,
                    });
                }
            });
        }
    };

    const handleResetPassword = (user: User) => {
        if (confirm(`Reset password for ${user.username} to 'password'?`)) {
            router.put(route('users.reset-password', user.id), {
                password: 'password' // In a real app, might prompt for new password
            }, {
                onSuccess: () => {
                    toast({
                        title: "Password Reset",
                        description: `Password for ${user.username} has been reset.`,
                    });
                }
            })
        }
    }

    const breadcrumbs = [
        {
            title: 'Dashboard',
            href: '/dashboard',
        },
        {
            title: 'Manajemen User',
            href: '/users',
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manajemen User" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Manajemen User</h1>
                        <p className="text-muted-foreground">
                            Kelola akun pengguna, role, dan status akses sistem.
                        </p>
                    </div>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Tambah User
                    </Button>
                </div>

                <Card className="border-slate-200 shadow-sm">
                    <CardHeader className="pb-3">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <CardTitle className="text-base font-medium">Data Pengguna ({users.total})</CardTitle>
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                                <div className="relative">
                                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        placeholder="Cari user..."
                                        className="pl-8 w-full sm:w-[250px]"
                                        value={search}
                                        onChange={(e) => handleSearch(e.target.value)}
                                    />
                                </div>
                                <Select value={roleFilter} onValueChange={handleRoleFilter}>
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Filter Role" />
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
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-slate-50">
                                        <TableHead className="w-[200px]">Info User</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Terdaftar</TableHead>
                                        <TableHead className="text-right">Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {users.data.length > 0 ? (
                                        users.data.map((user) => (
                                            <TableRow key={user.id}>
                                                <TableCell>
                                                    <div className="flex flex-col">
                                                        <span className="font-semibold text-slate-900">{user.name}</span>
                                                        <span className="text-xs text-muted-foreground">{user.email}</span>
                                                        <span className="text-xs text-muted-foreground font-mono">{user.username}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant={user.role === 'admin' ? 'default' : user.role === 'petugas' ? 'secondary' : 'outline'} className="capitalize">
                                                        {user.role}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline" className={user.status === 'active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}>
                                                        {user.status || 'Active'}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-muted-foreground text-sm">
                                                    {new Date(user.created_at).toLocaleDateString()}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                                <span className="sr-only">Open menu</span>
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                                                            <DropdownMenuItem>
                                                                <Edit className="mr-2 h-4 w-4" /> Edit Data
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem onClick={() => handleResetPassword(user)}>
                                                                <KeyRound className="mr-2 h-4 w-4" /> Reset Password
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem className="text-yellow-600 focus:text-yellow-600">
                                                                <Ban className="mr-2 h-4 w-4" /> Nonaktifkan
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem className="text-red-600 focus:text-red-600" onClick={() => handleDelete(user)}>
                                                                <Trash2 className="mr-2 h-4 w-4" /> Hapus User
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={5} className="h-24 text-center">
                                                Tidak ada user ditemukan.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
