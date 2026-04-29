import { Head, Link, router, usePage } from '@inertiajs/react';
import { Archive, CheckCircle, Clock, Filter, MessageSquare, MoreHorizontal, Plus, Search } from 'lucide-react';
import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, type SharedData } from '@/types';

// Define types locally or import if available
interface User {
    id: number;
    name: string;
}

interface Departemen {
    id: number;
    nama_departemen: string;
}

interface Item {
    id: number;
    nama: string;
}

interface Pengaduan {
    id: number;
    judul: string;
    deskripsi: string;
    status: 'open' | 'in_progress' | 'waiting' | 'resolved' | 'closed';
    progress: number;
    lokasi: string;
    created_at: string;
    user: User;
    departemen?: Departemen;
    barang?: Item;
    petugas?: User;
}

interface PaginationLinks {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedData<T> {
    data: T[];
    links: PaginationLinks[];
    current_page: number;
    last_page: number;
    prev_page_url: string | null;
    next_page_url: string | null;
    total: number;
}

interface Props {
    pengaduans: PaginatedData<Pengaduan>;
    filters: {
        status?: string;
        departemen_id?: string;
        search?: string;
    };
    can: {
        create_pengaduan: boolean;
    };
    departemens: Departemen[];
}

const statusColors = {
    open: 'bg-blue-500',
    in_progress: 'bg-yellow-500',
    waiting: 'bg-orange-500',
    resolved: 'bg-green-500',
    closed: 'bg-gray-500',
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Pengaduan',
        href: '/pengaduan',
    },
];

export default function Index({ pengaduans, filters, can, departemens }: Props) {
    const { auth } = usePage<SharedData>().props;
    const [search, setSearch] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || 'all');
    const [deptFilter, setDeptFilter] = useState(filters.departemen_id || 'all');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            route('pengaduan.index'),
            { search, status: statusFilter === 'all' ? undefined : statusFilter, departemen_id: deptFilter === 'all' ? undefined : deptFilter },
            { preserveState: true }
        );
    };

    const handleFilterChange = (key: string, value: string) => {
        if (key === 'status') setStatusFilter(value);
        if (key === 'departemen_id') setDeptFilter(value);

        router.get(
            route('pengaduan.index'),
            {
                search,
                status: (key === 'status' ? value : statusFilter) === 'all' ? undefined : (key === 'status' ? value : statusFilter),
                departemen_id: (key === 'departemen_id' ? value : deptFilter) === 'all' ? undefined : (key === 'departemen_id' ? value : deptFilter)
            },
            { preserveState: true }
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Pengaduan" />

            <div className="flex flex-col gap-6 p-4 md:p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Pengaduan & Tiket</h1>
                        <p className="text-muted-foreground">Kelola laporan kerusakan dan permintaan perbaikan.</p>
                    </div>
                    {can.create_pengaduan && (
                        <Button asChild>
                            <Link href={route('pengaduan.create')}>
                                <Plus className="mr-2 size-4" />
                                Buat Pengaduan
                            </Link>
                        </Button>
                    )}
                </div>

                <Card>
                    <CardHeader className="pb-3">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <CardTitle>Daftar Pengaduan</CardTitle>
                            <div className="flex flex-col gap-2 md:flex-row md:items-center">
                                <form onSubmit={handleSearch} className="relative">
                                    <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
                                    <Input
                                        type="search"
                                        placeholder="Cari pengaduan..."
                                        className="w-full pl-8 md:w-[200px] lg:w-[300px]"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                    />
                                </form>
                                <Select value={statusFilter} onValueChange={(val) => handleFilterChange('status', val)}>
                                    <SelectTrigger className="w-full md:w-[150px]">
                                        <SelectValue placeholder="Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Status</SelectItem>
                                        <SelectItem value="open">Open</SelectItem>
                                        <SelectItem value="in_progress">In Progress</SelectItem>
                                        <SelectItem value="waiting">Waiting</SelectItem>
                                        <SelectItem value="resolved">Resolved</SelectItem>
                                        <SelectItem value="closed">Closed</SelectItem>
                                    </SelectContent>
                                </Select>
                                {auth.user.role === 'admin' && (
                                    <Select value={deptFilter} onValueChange={(val) => handleFilterChange('departemen_id', val)}>
                                        <SelectTrigger className="w-full md:w-[180px]">
                                            <SelectValue placeholder="Departemen" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Semua Departemen</SelectItem>
                                            {departemens.map((dept) => (
                                                <SelectItem key={dept.id} value={String(dept.id)}>
                                                    {dept.nama_departemen}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Judul</TableHead>
                                    <TableHead>Departemen & Barang</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Progress</TableHead>
                                    <TableHead className="text-right">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {pengaduans.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-24 text-center">
                                            Tidak ada pengaduan ditemukan.
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    pengaduans.data.map((item) => (
                                        <TableRow key={item.id}>
                                            <TableCell>
                                                <div className="flex flex-col">
                                                    <span className="font-medium">{item.judul}</span>
                                                    <span className="text-xs text-muted-foreground line-clamp-1">{item.deskripsi}</span>
                                                    <div className="mt-1 flex items-center text-xs text-muted-foreground">
                                                        <Clock className="mr-1 size-3" />
                                                        {new Date(item.created_at).toLocaleDateString()}
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-medium">{item.departemen?.nama_departemen || '-'}</span>
                                                    <span className="text-xs text-muted-foreground">{item.barang?.nama || 'Unknown Item'}</span>
                                                    <span className="text-xs text-muted-foreground italic">{item.lokasi}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge className={statusColors[item.status] || 'bg-gray-500'}>
                                                    {item.status.replace('_', ' ').toUpperCase()}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <div className="w-[60px]">
                                                    <div className="flex justify-between text-xs mb-1">
                                                        <span>{item.progress}%</span>
                                                    </div>
                                                    <div className="h-2 w-full rounded-full bg-secondary">
                                                        <div
                                                            className="h-full rounded-full bg-primary"
                                                            style={{ width: `${item.progress}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" className="size-8 p-0">
                                                            <MoreHorizontal className="size-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                                                        <Link href={route('pengaduan.show', item.id)}>
                                                            <DropdownMenuItem>
                                                                Detail
                                                            </DropdownMenuItem>
                                                        </Link>
                                                        {/* Add more actions like quick status update if needed */}
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>

                        {/* Pagination Links */}
                        <div className="mt-4 flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                                Menampilkan {pengaduans.data.length} dari {pengaduans.total} data
                            </div>
                            <div className="flex gap-1">
                                {pengaduans.links.map((link, i) => (
                                    link.url ? (
                                        <Link
                                            key={i}
                                            href={link.url}
                                            className={`px-3 py-1 rounded-md text-sm ${link.active ? 'bg-primary text-primary-foreground' : 'bg-secondary hover:bg-secondary/80'}`}
                                        >
                                            {link.label.replace('&laquo;', '«').replace('&raquo;', '»')}
                                        </Link>
                                    ) : (
                                        <span
                                            key={i}
                                            className="px-3 py-1 rounded-md text-sm text-muted-foreground bg-secondary/50 cursor-not-allowed"
                                        >
                                            {link.label.replace('&laquo;', '«').replace('&raquo;', '»')}
                                        </span>
                                    )
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
