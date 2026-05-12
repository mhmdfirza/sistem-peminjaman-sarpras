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
import { Edit, Plus, Search, Trash2, Eye, FileDown, CheckCircle2, Loader2, RefreshCw, MapPin, History as HistoryIcon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useDebounce } from '@/hooks/use-debounce';
import { useConfirmation } from '@/context/confirmation-context';
import AppLayout from '@/layouts/app-layout';
import ItemModal from './components/item-modal';
import ItemSheet from './components/item-sheet';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DataTable } from '@/components/data-table';
import { Pagination } from '@/components/pagination';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import * as XLSX from 'xlsx';

// Types (Ideally move to types/index.d.ts) 
interface Sarpras {
    id: number;
    kode: string;
    nama: string;
    category_id: number;
    keterangan: 'asset' | 'consumable';
    lokasi_id: number;
    jumlah_stok: number;
    kondisi_saat_ini: string;
    status: 'tersedia' | 'dipinjam' | 'maintenance';
    catatan: string | null;
    created_at: string;
    updated_at: string;
    lokasi?: { id: number; nama_lokasi: string };
    category?: { id: number; nama_kategori: string };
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
    categories: Array<{ id: number; nama_kategori: string }>;
    filters: {
        search?: string;
        lokasi?: string;
        category_id?: string;
        keterangan?: string;
        kondisi?: string;
        status?: string;
        sort?: string;
        direction?: string;
    }
}

export default function SarprasIndex({ auth, sarpras, locations, categories, filters }: Props) {
    const { toast } = useToast();
    const { confirm } = useConfirmation();
    const [search, setSearch] = useState(filters.search || '');
    const debouncedSearch = useDebounce(search, 500);
    const [locationFilter, setLocationFilter] = useState(filters.lokasi || 'all');
    const [categoryFilter, setCategoryFilter] = useState(filters.category_id || 'all');
    const [keteranganFilter, setKeteranganFilter] = useState(filters.keterangan || 'all');
    const [conditionFilter, setConditionFilter] = useState(filters.kondisi || 'all');

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<Sarpras | null>(null);

    // Bulk Selection State
    const [selectedItems, setSelectedItems] = useState<number[]>([]);
    const [isSelectingAll, setIsSelectingAll] = useState(false);

    // Debounced Search Effect
    useEffect(() => {
        // Only trigger if search actually changed from URL filters
        if (debouncedSearch !== (filters.search || '')) {
            router.get(
                '/sarpras',
                { ...filters, search: debouncedSearch, page: 1 }, // Reset to page 1 on search
                { preserveState: true, replace: true, preserveScroll: true }
            );
        }
    }, [debouncedSearch]);

    const handleSearch = (term: string) => {
        setSearch(term);
    };

    const handleFilterChange = (key: string, value: string) => {
        if (key === 'lokasi') setLocationFilter(value);
        if (key === 'category_id') setCategoryFilter(value);
        if (key === 'keterangan') setKeteranganFilter(value);
        if (key === 'keterangan') setKeteranganFilter(value);
        if (key === 'kondisi') setConditionFilter(value);
        // Status filter directly triggers router.get via [key]: value mapping

        // Reset to page 1 when filter changes
        router.get('/sarpras', { ...filters, [key]: value, page: 1 }, { preserveState: true, replace: true });
    };

    const handleDelete = async (item: Sarpras) => {
        const confirmed = await confirm({
            title: 'Hapus Sarpras',
            description: `Apakah Anda yakin ingin menghapus "${item.nama}"? Data akan dipindahkan ke sampah.`,
            confirmText: 'Ya, Hapus',
            variant: 'destructive',
        });

        if (confirmed) {
            router.delete(route('sarpras.destroy', { sarpras: item.id, confirmed: true }), {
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

    // Selection Handlers
    const toggleSelectItem = (itemId: number) => {
        setSelectedItems(prev =>
            prev.includes(itemId)
                ? prev.filter(id => id !== itemId)  // Deselect
                : [...prev, itemId]                  // Select
        );
    };

    const handleSelectAllRecords = async () => {
        setIsSelectingAll(true);
        try {
            const response = await fetch(
                route('sarpras.all-ids', filters),
                { headers: { 'Accept': 'application/json' } }
            );

            if (response.ok) {
                const data = await response.json();
                setSelectedItems(data.ids);
                toast({
                    title: "Berhasil!",
                    description: `${data.count} item telah dipilih.`,
                });
            } else {
                throw new Error('Failed to fetch');
            }
        } catch (error) {
            toast({
                title: "Error",
                description: "Gagal memuat semua item IDs.",
                variant: "destructive",
            });
        } finally {
            setIsSelectingAll(false);
        }
    };

    // Bulk Operation Handlers
    const handleBulkDelete = async () => {
        if (selectedItems.length === 0) return;

        const confirmed = await confirm({
            title: 'Hapus Massal',
            description: `Apakah Anda yakin ingin menghapus ${selectedItems.length} item yang dipilih?`,
            confirmText: 'Ya, Hapus Semua',
            variant: 'destructive',
        });

        if (confirmed) {
            router.post(route('sarpras.bulk-delete'), {
                sarpras_ids: selectedItems,
                confirmed: true
            }, {
                onSuccess: () => {
                    toast({
                        title: "Berhasil",
                        description: `${selectedItems.length} item berhasil dihapus.`
                    });
                    setSelectedItems([]);
                }
            });
        }
    };

    const handleBulkStatusChange = async (status: string) => {
        if (selectedItems.length === 0) return;

        const confirmed = await confirm({
            title: 'Ubah Status Massal',
            description: `Ubah status ${selectedItems.length} item menjadi "${status}"?`,
            confirmText: 'Ya, Ubah Status',
        });

        if (confirmed) {
            router.post(route('sarpras.bulk-update-status'), {
                sarpras_ids: selectedItems,
                status: status,
                confirmed: true
            }, {
                onSuccess: () => {
                    toast({
                        title: "Berhasil",
                        description: `Status ${selectedItems.length} item berhasil diubah.`
                    });
                    setSelectedItems([]);
                }
            });
        }
    };

    const handleBulkLocationMove = async (lokasiId: number) => {
        if (selectedItems.length === 0) return;

        const lokasiName = locations.find(l => l.id === lokasiId)?.nama_lokasi;

        const confirmed = await confirm({
            title: 'Pindah Lokasi Massal',
            description: `Pindahkan ${selectedItems.length} item ke "${lokasiName}"?`,
            confirmText: 'Ya, Pindahkan',
        });

        if (confirmed) {
            router.post(route('sarpras.bulk-update-location'), {
                sarpras_ids: selectedItems,
                lokasi_id: lokasiId,
                confirmed: true
            }, {
                onSuccess: () => {
                    toast({
                        title: "Berhasil",
                        description: `${selectedItems.length} item berhasil dipindahkan.`
                    });
                    setSelectedItems([]);
                }
            });
        }
    };

    const handleBulkExport = () => {
        if (selectedItems.length === 0) return;

        const itemsToExport = sarpras.data
            .filter(item => selectedItems.includes(item.id))
            .map(item => ({
                ID: item.id,
                Kode: item.kode,
                Nama: item.nama,
                Kategori: item.category?.nama_kategori || '-',
                Lokasi: item.lokasi?.nama_lokasi || '-',
                Jenis: item.keterangan,
                Kondisi: item.kondisi_saat_ini,
                Status: item.status,
                Stok: item.jumlah_stok
            }));

        const ws = XLSX.utils.json_to_sheet(itemsToExport);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Sarpras");
        XLSX.writeFile(wb, `sarpras_export_${Date.now()}.xlsx`);

        toast({
            title: "Export Berhasil",
            description: `${itemsToExport.length} item berhasil di-export.`,
        });

        setSelectedItems([]);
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
                        {auth.user.role !== 'petugas' && (
                            <>
                                <TabsTrigger value="locations" onClick={() => router.get('/locations')}>Lokasi Sarpras</TabsTrigger>
                                <TabsTrigger value="categories" onClick={() => router.get('/categories')}>Kategori Sarpras</TabsTrigger>
                            </>
                        )}
                    </TabsList>
                </Tabs>

                <Card className="border-slate-200 shadow-sm mt-0">
                    <CardHeader className="pb-3">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <CardTitle className="text-base font-medium">Data Item ({sarpras.total})</CardTitle>
                            <div className="flex flex-wrap gap-2 items-center">
                                {/* Bulk Actions Toolbar */}
                                {selectedItems.length > 0 && (
                                    <>
                                        <Button variant="outline" size="sm" onClick={handleBulkExport} className="h-9">
                                            <FileDown className="mr-2 h-4 w-4" />
                                            Export ({selectedItems.length})
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setSelectedItems([])}
                                            className="h-9"
                                        >
                                            Clear Selection
                                        </Button>

                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="outline" size="sm" className="h-9">
                                                    <RefreshCw className="mr-2 h-4 w-4" />
                                                    Ubah Status
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent>
                                                <DropdownMenuItem onClick={() => handleBulkStatusChange('tersedia')}>
                                                    Tersedia
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleBulkStatusChange('dipinjam')}>
                                                    Dipinjam
                                                </DropdownMenuItem>
                                                <DropdownMenuItem onClick={() => handleBulkStatusChange('maintenance')}>
                                                    Maintenance
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>

                                        {auth.user.role !== 'petugas' && (
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="outline" size="sm" className="h-9">
                                                        <MapPin className="mr-2 h-4 w-4" />
                                                        Pindah Lokasi
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent>
                                                    {locations.map(loc => (
                                                        <DropdownMenuItem key={loc.id} onClick={() => handleBulkLocationMove(loc.id)}>
                                                            {loc.nama_lokasi}
                                                        </DropdownMenuItem>
                                                    ))}
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        )}

                                        <Button
                                            variant="destructive"
                                            size="sm"
                                            onClick={handleBulkDelete}
                                            className="h-9"
                                        >
                                            <Trash2 className="mr-2 h-4 w-4" />
                                            Hapus ({selectedItems.length})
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
                            </div>
                        </div>
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center w-full sm:w-auto pt-2">
                            <div className="relative">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Cari kode/nama..."
                                    className="pl-8 w-full sm:w-[200px]"
                                    value={search}
                                    onChange={(e) => handleSearch(e.target.value)}
                                />
                            </div>
                            {auth.user.role !== 'petugas' && (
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
                            )}
                            <Select value={categoryFilter} onValueChange={(val) => handleFilterChange('category_id', val)}>
                                <SelectTrigger className="w-[150px]">
                                    <SelectValue placeholder="Kategori" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Semua Kategori</SelectItem>
                                    {categories.map((cat) => (
                                        <SelectItem key={cat.id} value={String(cat.id)}>{cat.nama_kategori}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Select value={keteranganFilter} onValueChange={(val) => handleFilterChange('keterangan', val)}>
                                <SelectTrigger className="w-[150px]">
                                    <SelectValue placeholder="Jenis" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Semua Jenis</SelectItem>
                                    <SelectItem value="asset">Asset</SelectItem>
                                    <SelectItem value="consumable">Consumable</SelectItem>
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
                            <Select value={filters.status || 'all'} onValueChange={(val) => handleFilterChange('status', val)}>
                                <SelectTrigger className="w-[150px]">
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Semua Status</SelectItem>
                                    <SelectItem value="available">Tersedia</SelectItem>
                                    <SelectItem value="on_loan">Dipinjam</SelectItem>
                                    <SelectItem value="maintenance">Perbaikan</SelectItem>
                                    <SelectItem value="lost">Hilang</SelectItem>
                                    <SelectItem value="broken">Rusak Berat</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <DataTable
                            data={sarpras.data}
                            keyExtractor={(row) => row.id}
                            onRowDoubleClick={(row) => toggleSelectItem(row.id)}
                            selectedIds={selectedItems}
                            getRowClassName={(row) =>
                                selectedItems.includes(row.id)
                                    ? 'bg-blue-50 hover:bg-blue-100'
                                    : ''
                            }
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
                                    render: (row) => row.category?.nama_kategori || '-',
                                },
                                {
                                    header: 'Lokasi',
                                    render: (row) => row.lokasi?.nama_lokasi || '-',
                                },
                                {
                                    header: 'Jenis',
                                    render: (row) => (
                                        <Badge variant={row.keterangan === 'asset' ? 'default' : 'secondary'}>
                                            {row.keterangan === 'asset' ? 'Asset' : 'Consumable'}
                                        </Badge>
                                    ),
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
                                    label: 'Riwayat',
                                    icon: <HistoryIcon className="mr-2 h-4 w-4" />,
                                    onClick: (row) => router.get(route('sarpras.history', row.id)),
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

                        {/* Pagination */}
                        <Pagination
                            currentPage={sarpras.current_page}
                            lastPage={sarpras.last_page}
                            total={sarpras.total}
                            perPage={10}
                            onPageChange={(page) => router.get('/sarpras', { ...filters, page })}
                        />
                    </CardContent>
                </Card>

                {/* Modals & Sheet */}
                <ItemModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    item={selectedItem}
                    locations={locations}
                    categories={categories}
                />

                <ItemSheet
                    isOpen={isSheetOpen}
                    onClose={() => setIsSheetOpen(false)}
                    item={selectedItem}
                />
            </div>
        </AppLayout >
    );
}
