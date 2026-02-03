import { Head, Link, router } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import { SharedData } from '@/types';
import { Edit, MoreHorizontal, Plus, Search, Trash2, Eye } from 'lucide-react';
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
import ItemModal from './components/item-modal';
import ItemSheet from './components/item-sheet';

// Types (Ideally move to types/index.d.ts)
interface Sarpras {
    id: number;
    kode: string;
    nama: string;
    kategori: string;
    lokasi_id: number;
    jumlah_stok: number;
    kondisi_saat_ini: string;
    status: 'tersedia' | 'dipinjam' | 'maintenance';
    catatan: string | null;
    created_at: string;
    updated_at: string;
    lokasi?: { id: number; nama: string };
    items_count?: number;
}

interface Location {
    id: number;
    nama: string;
}

interface PaginatedSarpras {
    data: Sarpras[];
    links: any[];
    current_page: number;
    last_page: number;
    total: number;
}

interface Props extends SharedData {
    sarpras: PaginatedSarpras;
    locations: Location[];
    categories: string[];
    filters: {
        search?: string;
        lokasi?: string;
        kategori?: string;
        kondisi?: string;
        sort?: string;
        direction?: string;
    }
}

export default function SarprasIndex({ sarpras, locations, categories, filters }: Props) {
    const { toast } = useToast();
    const [search, setSearch] = useState(filters.search || '');
    const [locationFilter, setLocationFilter] = useState(filters.lokasi || 'all');
    const [categoryFilter, setCategoryFilter] = useState(filters.kategori || 'all');
    const [conditionFilter, setConditionFilter] = useState(filters.kondisi || 'all');

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<Sarpras | null>(null);

    const handleSearch = (term: string) => {
        setSearch(term);
        router.get('/sarpras', { ...filters, search: term }, { preserveState: true, replace: true });
    };

    const handleFilterChange = (key: string, value: string) => {
        if (key === 'lokasi') setLocationFilter(value);
        if (key === 'kategori') setCategoryFilter(value);
        if (key === 'kondisi') setConditionFilter(value);

        router.get('/sarpras', { ...filters, [key]: value }, { preserveState: true, replace: true });
    };

    const handleDelete = (item: Sarpras) => {
        if (confirm(`Are you sure you want to delete ${item.nama}?`)) {
            router.delete(`/sarpras/${item.id}`, {
                onSuccess: () => {
                    toast({ title: "Deleted", description: "Item deleted successfully." });
                }
            });
        }
    };

    const openCreateModal = () => {
        setSelectedItem(null);
        setIsModalOpen(true);
    };

    const openEditModal = (item: Sarpras) => {
        setSelectedItem(item);
        setIsModalOpen(true);
    };

    const openDetailSheet = (item: Sarpras) => {
        setSelectedItem(item);
        setIsSheetOpen(true);
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Manajemen Sarpras', href: '/sarpras' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manajemen Sarpras" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Manajemen Sarpras</h1>
                        <p className="text-muted-foreground">Kelola data sarana dan prasarana sekolah.</p>
                    </div>
                    <Button onClick={openCreateModal}>
                        <Plus className="mr-2 h-4 w-4" /> Tambah Sarpras
                    </Button>
                </div>

                <Card className="border-slate-200 shadow-sm mt-0">
                    <CardHeader className="pb-3">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <CardTitle className="text-base font-medium">Data Item ({sarpras.total})</CardTitle>
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                                <div className="relative">
                                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        placeholder="Cari kode/nama..."
                                        className="pl-8 w-full sm:w-[200px]"
                                        value={search}
                                        onChange={(e) => handleSearch(e.target.value)}
                                    />
                                </div>
                                <Select value={locationFilter} onValueChange={(val) => handleFilterChange('lokasi', val)}>
                                    <SelectTrigger className="w-[150px]">
                                        <SelectValue placeholder="Lokasi" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Lokasi</SelectItem>
                                        {locations.map(loc => (
                                            <SelectItem key={loc.id} value={String(loc.id)}>{loc.nama}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <Select value={categoryFilter} onValueChange={(val) => handleFilterChange('kategori', val)}>
                                    <SelectTrigger className="w-[150px]">
                                        <SelectValue placeholder="Kategori" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Kategori</SelectItem>
                                        {categories.map((cat, idx) => (
                                            <SelectItem key={idx} value={cat}>{cat}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <Select value={conditionFilter} onValueChange={(val) => handleFilterChange('kondisi', val)}>
                                    <SelectTrigger className="w-[150px]">
                                        <SelectValue placeholder="Kondisi" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Kondisi</SelectItem>
                                        <SelectItem value="Baik">Baik</SelectItem>
                                        <SelectItem value="Cacat">Cacat</SelectItem>
                                        <SelectItem value="Rusak">Rusak</SelectItem>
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
                                        <TableHead>Nama Barang</TableHead>
                                        <TableHead>Kategori</TableHead>
                                        <TableHead className="text-right">Total Item</TableHead>
                                        <TableHead className="text-right">Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {sarpras.data.length > 0 ? (
                                        sarpras.data.map((item) => (
                                            <TableRow key={item.id}>
                                                <TableCell>
                                                    <div className="flex flex-col">
                                                        <span className="font-semibold text-slate-900">{item.nama}</span>
                                                        <span className="text-xs text-muted-foreground font-mono">{item.kode}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>{item.kategori}</TableCell>
                                                <TableCell className="text-right">{item.items_count !== undefined ? item.items_count : item.jumlah_stok}</TableCell>
                                                <TableCell className="text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                                                            <DropdownMenuItem onClick={() => openDetailSheet(item)}>
                                                                <Eye className="mr-2 h-4 w-4" /> Detail
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem onClick={() => openEditModal(item)}>
                                                                <Edit className="mr-2 h-4 w-4" /> Edit
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem className="text-red-600 focus:text-red-600" onClick={() => handleDelete(item)}>
                                                                <Trash2 className="mr-2 h-4 w-4" /> Hapus
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={4} className="h-24 text-center">
                                                Tidak ada data sarpras.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>

                {/* Modals & Sheet */}
                <ItemModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    item={selectedItem}
                    locations={locations}
                />

                <ItemSheet
                    isOpen={isSheetOpen}
                    onClose={() => setIsSheetOpen(false)}
                    item={selectedItem}
                />
            </div>
        </AppLayout>
    );
}
