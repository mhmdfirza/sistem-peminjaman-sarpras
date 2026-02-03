import { type ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { type User } from '@/types';

export const columns = (
    onEdit: (user: User) => void,
    onDelete: (user: User) => void,
    onResetPassword: (user: User) => void
): ColumnDef<User>[] => [
        {
            accessorKey: 'name',
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
                    >
                        Nama
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                );
            },
        },
        {
            accessorKey: 'username',
            header: 'Username',
        },
        {
            accessorKey: 'email',
            header: 'Email',
        },
        {
            accessorKey: 'role',
            header: 'Role',
            cell: ({ row }) => {
                const role = row.getValue('role') as string;
                return (
                    <Badge
                        variant={
                            role === 'admin'
                                ? 'destructive'
                                : role === 'petugas'
                                    ? 'default'
                                    : 'secondary'
                        }
                        className="capitalize"
                    >
                        {role}
                    </Badge>
                );
            },
        },
        {
            accessorKey: 'status',
            header: 'Status',
            cell: ({ row }) => {
                const status = row.getValue('status') as string;
                return (
                    <Badge
                        variant={status === 'active' ? 'outline' : 'secondary'}
                        className={
                            status === 'active'
                                ? 'border-green-500 text-green-500'
                                : 'text-slate-500'
                        }
                    >
                        {status === 'active' ? 'Aktif' : 'Nonaktif'}
                    </Badge>
                );
            },
        },
        {
            accessorKey: 'last_login_at',
            header: 'Login Terakhir',
            cell: ({ row }) => {
                const date = row.getValue('last_login_at');
                if (!date) return <span className="text-slate-400">-</span>;
                return new Date(date as string).toLocaleString('id-ID', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                });
            },
        },
        {
            id: 'actions',
            cell: ({ row }) => {
                const user = row.original;

                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => onEdit(user)}>
                                Edit User
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onResetPassword(user)}>
                                Reset Password
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                                onClick={() => onDelete(user)}
                                className="text-red-600 focus:text-red-600"
                            >
                                Hapus User
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                );
            },
        },
    ];
