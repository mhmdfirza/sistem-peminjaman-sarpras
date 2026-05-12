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
import CategoryModal from './components/category-modal';
import { DataTable } from '@/components/data-table';
import { useConfirmation } from '@/context/confirmation-context';

interface Category {
    id: number;
    nama_kategori: string;
    deskripsi: string | null;
    sarpras_count: number;
    created_at: string;
}

interface PaginatedCategories {
    data: Category[];
    links: any[];
    current_page: number;
    last_page: number;
    total: number;
}

interface Props extends SharedData {
    categories: PaginatedCategories;
    filters: {
        search?: string;
    }
}

export default function CategoriesIndex({ categories, filters }: Props) {
    const { toast } = useToast();
    const { confirm } = useConfirmation();
    const [search, setSearch] = useState(filters.search || '');

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

    const debouncedSearch = useDebounce(search, 500);

    useEffect(() => {
        if (debouncedSearch !== filters.search) {
            router.get('/admin/categories', { ...filters, search: debouncedSearch }, { preserveState: true, replace: true });
        }
    }, [debouncedSearch]);

    const handleSearch = (term: string) => {
        setSearch(term);
    };

    const handleDelete = async (category: Category) => {
        if (category.sarpras_count > 0) {
            toast({
                title: "Tidak Dapat Menghapus",
                description: `Kategori ini masih memiliki ${category.sarpras_count} barang sarpras. Hapus atau pindahkan barang terlebih dahulu.`,
                variant: "destructive"
            });
            return;
        }

        const confirmed = await confirm({
            title: 'Hapus Kategori',
            description: `Apakah Anda yakin ingin menghapus kategori "${category.nama_kategori}"?`,
            confirmText: 'Ya, Hapus',
            variant: 'destructive',
        });

        if (confirmed) {
            router.delete(`/admin/categories/${category.id}`, {
                data: { confirmed: true },
                onSuccess: () => {
                    toast({
                        title: "Berhasil",
                        description: "Kategori berhasil dihapus."
                    });
                },
                onError: () => {
                    toast({
                        title: "Gagal",
                        description: "Gagal menghapus kategori.",
                        variant: "destructive"
                    });
                }
            });
        }
    };

    const openCreateModal = () => {
        setSelectedCategory(null);
        setIsModalOpen(true);
    };

    const openEditModal = (category: Category) => {
        setSelectedCategory(category);
        setIsModalOpen(true);
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Manajemen Sarpras', href: '/sarpras' },
        { title: 'Kategori', href: '/admin/categories' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kategori Sarpras" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Manajemen Sarpras</h1>
                        <p className="text-muted-foreground">Kelola data sarana, prasarana, lokasi, dan kategori.</p>
                    </div>
                    <Button onClick={openCreateModal}>
                        <Plus className="mr-2 h-4 w-4" /> Tambah Kategori
                    </Button>
                </div>

                <Tabs defaultValue="categories" className="w-full">
                    <TabsList>
                        <TabsTrigger value="items" onClick={() => router.get('/sarpras')}>Data Sarpras</TabsTrigger>
                        <TabsTrigger value="locations" onClick={() => router.get('/admin/locations')}>Lokasi Sarpras</TabsTrigger>
                        <TabsTrigger value="categories" className="data-[state=active]:bg-slate-100">Kategori Sarpras</TabsTrigger>
                    </TabsList>
                </Tabs>

                <Card className="border-slate-200 shadow-sm mt-0">
                    <CardHeader className="pb-3">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <CardTitle className="text-base font-medium">Data Kategori ({categories.total})</CardTitle>
                            <div className="relative">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Cari kategori..."
                                    className="pl-8 w-full sm:w-[250px]"
                                    value={search}
                                    onChange={(e) => handleSearch(e.target.value)}
                                />
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <DataTable
                            data={categories.data}
                            keyExtractor={(row) => row.id}
                            columns={[
                                {
                                    header: 'Nama Kategori',
                                    accessor: 'nama_kategori',
                                    className: 'font-medium',
                                },
                                {
                                    header: 'Deskripsi',
                                    render: (row) => row.deskripsi || '-',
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
                                    label: (row: Category) =>
                                        row.sarpras_count > 0
                                            ? `Hapus (${row.sarpras_count} barang)`
                                            : 'Hapus',
                                    icon: <Trash2 className="mr-2 h-4 w-4" />,
                                    onClick: handleDelete,
                                    disabled: (row) => row.sarpras_count > 0,
                                    className: 'text-red-600 focus:text-red-600 hover:text-red-700',
                                    separator: true,
                                },
                            ]}
                            emptyMessage="Tidak ada kategori ditemukan."
                        />
                    </CardContent>
                </Card>

                {/* Modal */}
                <CategoryModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    category={selectedCategory}
                />
            </div>
        </AppLayout>
    );
}
