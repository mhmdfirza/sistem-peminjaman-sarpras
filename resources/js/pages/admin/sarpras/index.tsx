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
import { SharedData } from '@/types';
import { Edit, Plus, Search, Trash2, Eye } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useDebounce } from '@/hooks/use-debounce';
import AppLayout from '@/layouts/app-layout';
import ItemModal from './components/item-modal';
import ItemSheet from './components/item-sheet';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DataTable } from '@/components/data-table';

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
    lokasi?: { id: number; nama_lokasi: string };
    items_count?: number;
}

interface Location {
    id: number;
    nama_lokasi: string;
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
    const debouncedSearch = useDebounce(search, 500);
    const [locationFilter, setLocationFilter] = useState(filters.lokasi || 'all');
    const [categoryFilter, setCategoryFilter] = useState(filters.kategori || 'all');
    const [conditionFilter, setConditionFilter] = useState(filters.kondisi || 'all');

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<Sarpras | null>(null);

    // Debounced Search Effect
    useEffect(() => {
        if (debouncedSearch !== filters.search) {
            router.get(
                '/sarpras',
                { ...filters, search: debouncedSearch },
                { preserveState: true, replace: true, preserveScroll: true }
            );
        }
    }, [debouncedSearch]);

    const handleSearch = (term: string) => {
        setSearch(term);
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
                        <p className="text-muted-foreground">Kelola data sarana, prasarana, dan lokasi.</p>
                    </div>
                    <Button onClick={openCreateModal}>
                        <Plus className="mr-2 h-4 w-4" /> Tambah Sarpras
                    </Button>
                </div>

                <Tabs defaultValue="items" className="w-full">
                    <TabsList>
                        <TabsTrigger value="items" className="data-[state=active]:bg-slate-100">Data Sarpras</TabsTrigger>
                        <TabsTrigger value="locations" onClick={() => router.get('/locations')}>Lokasi Sarpras</TabsTrigger>
                        <TabsTrigger value="categories" onClick={() => router.get('/categories')}>Kategori Sarpras</TabsTrigger>
                    </TabsList>
                </Tabs>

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
                                            <SelectItem key={loc.id} value={String(loc.id)}>{loc.nama_lokasi}</SelectItem>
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
                        <DataTable
                            data={sarpras.data}
                            keyExtractor={(row) => row.id}
                            columns={[
                                {
                                    header: 'Nama Barang',
                                    render: (row) => (
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-slate-900">{row.nama}</span>
                                            <span className="text-xs text-muted-foreground font-mono">{row.kode}</span>
                                        </div>
                                    ),
                                },
                                {
                                    header: 'Kategori',
                                    accessor: 'kategori',
                                },
                                {
                                    header: 'Total Item',
                                    render: (row) => row.items_count !== undefined ? row.items_count : row.jumlah_stok,
                                    align: 'right',
                                },
                            ]}
                            actions={[
                                {
                                    label: 'Detail',
                                    icon: <Eye className="mr-2 h-4 w-4" />,
                                    onClick: openDetailSheet,
                                },
                                {
                                    label: 'Edit',
                                    icon: <Edit className="mr-2 h-4 w-4" />,
                                    onClick: openEditModal,
                                },
                                {
                                    label: 'Hapus',
                                    icon: <Trash2 className="mr-2 h-4 w-4" />,
                                    onClick: handleDelete,
                                    className: 'text-red-600 focus:text-red-600',
                                    separator: true,
                                },
                            ]}
                            emptyMessage="Tidak ada data sarpras."
                        />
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
