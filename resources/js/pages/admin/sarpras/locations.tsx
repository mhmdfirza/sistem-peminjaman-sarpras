import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { SharedData } from '@/types';
import { Edit, Plus, Search, Trash2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useDebounce } from '@/hooks/use-debounce';
import AppLayout from '@/layouts/app-layout';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import LocationModal from './components/location-modal';
import { DataTable } from '@/components/data-table';

interface Department {
    id: number;
    nama_departemen: string;
}

interface Location {
    id: number;
    nama_lokasi: string;
    departemen_id: number;
    departemen: Department;
    sarpras_count: number;
    created_at: string;
    jam_operasional_buka: string | null;
    jam_operasional_tutup: string | null;
    durasi_pinjam_max_hari: number | null;
}

interface PaginatedLocations {
    data: Location[];
    links: any[];
    current_page: number;
    last_page: number;
    total: number;
}

interface Props extends SharedData {
    locations: PaginatedLocations;
    departments: Department[];
    filters: {
        search?: string;
    }
}

export default function LocationsIndex({ locations, departments, filters }: Props) {
    const { toast } = useToast();
    const [search, setSearch] = useState(filters.search || '');

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

    const debouncedSearch = useDebounce(search, 500);

    useEffect(() => {
        if (debouncedSearch !== filters.search) {
            router.get('/locations', { ...filters, search: debouncedSearch }, { preserveState: true, replace: true });
        }
    }, [debouncedSearch]);

    const handleSearch = (term: string) => {
        setSearch(term);
    };

    const handleDelete = (location: Location) => {
        if (location.sarpras_count > 0) {
            toast({
                title: "Cannot Delete",
                description: "Cannot delete location with associated items.",
                variant: "destructive"
            });
            return;
        }

        if (confirm(`Are you sure you want to delete location ${location.nama_lokasi}?`)) {
            router.delete(`/locations/${location.id}`, {
                onSuccess: () => {
                    toast({ title: "Deleted", description: "Location deleted successfully." });
                }
            });
        }
    };

    const openCreateModal = () => {
        setSelectedLocation(null);
        setIsModalOpen(true);
    };

    const openEditModal = (location: Location) => {
        setSelectedLocation(location);
        setIsModalOpen(true);
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Manajemen Sarpras', href: '/sarpras' },
        { title: 'Lokasi', href: '/locations' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Lokasi Sarpras" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Manajemen Sarpras</h1>
                        <p className="text-muted-foreground">Kelola data sarana, prasarana, dan lokasi.</p>
                    </div>
                    <Button onClick={openCreateModal}>
                        <Plus className="mr-2 h-4 w-4" /> Tambah Lokasi
                    </Button>
                </div>

                <Tabs defaultValue="locations" className="w-full">
                    <TabsList>
                        <TabsTrigger value="items" onClick={() => router.get('/sarpras')}>Data Sarpras</TabsTrigger>
                        <TabsTrigger value="locations" className="data-[state=active]:bg-slate-100">Lokasi Sarpras</TabsTrigger>
                        <TabsTrigger value="categories" onClick={() => router.get('/categories')}>Kategori Sarpras</TabsTrigger>
                    </TabsList>
                </Tabs>

                <Card className="border-slate-200 shadow-sm mt-0">
                    <CardHeader className="pb-3">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <CardTitle className="text-base font-medium">Data Lokasi ({locations.total})</CardTitle>
                            <div className="relative">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Cari lokasi..."
                                    className="pl-8 w-full sm:w-[250px]"
                                    value={search}
                                    onChange={(e) => handleSearch(e.target.value)}
                                />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <DataTable
                            data={locations.data}
                            keyExtractor={(row) => row.id}
                            columns={[
                                {
                                    header: 'Nama Lokasi',
                                    accessor: 'nama_lokasi',
                                    className: 'font-medium',
                                },
                                {
                                    header: 'Departemen',
                                    render: (row) => row.departemen?.nama_departemen || '-',
                                    className: 'text-muted-foreground',
                                }
                            ]}
                            actions={[
                                {
                                    label: 'Edit',
                                    icon: <Edit className="mr-2 h-4 w-4" />,
                                    onClick: openEditModal,
                                },
                                {
                                    label: 'Hapus',
                                    icon: <Trash2 className="mr-2 h-4 w-4" />,
                                    onClick: handleDelete,
                                    disabled: (row) => row.sarpras_count > 0,
                                    className: 'text-red-600 focus:text-red-600',
                                    separator: true,
                                },
                            ]}
                            emptyMessage="Tidak ada lokasi ditemukan."
                        />
                    </CardContent>
                </Card>

                {/* Modal */}
                <LocationModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    location={selectedLocation}
                    departments={departments}
                />
            </div>
        </AppLayout>
    );
}
