import { Head, Link, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { SharedData } from '@/types';
import { Edit, MoreHorizontal, Plus, Search, Trash2 } from 'lucide-react';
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
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CategoryModal from './components/category-modal';

interface Category {
    id: number;
    nama: string;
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
    const [search, setSearch] = useState(filters.search || '');

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

    const handleSearch = (term: string) => {
        setSearch(term);
        router.get('/categories', { ...filters, search: term }, { preserveState: true, replace: true });
    };

    const handleDelete = (category: Category) => {
        if (category.sarpras_count > 0) {
            toast({
                title: "Cannot Delete",
                description: "Cannot delete category with associated items.",
                variant: "destructive"
            });
            return;
        }

        if (confirm(`Are you sure you want to delete category ${category.nama}?`)) {
            router.delete(`/categories/${category.id}`, {
                onSuccess: () => {
                    toast({ title: "Deleted", description: "Category deleted successfully." });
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
        { title: 'Kategori', href: '/categories' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Kategori Sarpras" />
            <div className="flex h-full flex-1 flex-col gap-4 p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Manajemen Sarpras</h1>
                        <p className="text-muted-foreground">Kelola data sarana dan prasarana sekolah.</p>
                    </div>
                    <Button onClick={openCreateModal}>
                        <Plus className="mr-2 h-4 w-4" /> Tambah Kategori
                    </Button>
                </div>

                <Tabs defaultValue="categories" className="w-full">
                    <TabsList>
                        <TabsTrigger value="items" onClick={() => router.get('/sarpras')}>Data Sarpras</TabsTrigger>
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
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-slate-50">
                                        <TableHead>Nama Kategori</TableHead>
                                        <TableHead>Deskripsi</TableHead>
                                        <TableHead className="text-right">Jumlah Item</TableHead>
                                        <TableHead className="text-right">Aksi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {categories.data.length > 0 ? (
                                        categories.data.map((category) => (
                                            <TableRow key={category.id}>
                                                <TableCell className="font-medium">{category.nama}</TableCell>
                                                <TableCell className="text-muted-foreground">{category.deskripsi || '-'}</TableCell>
                                                <TableCell className="text-right">{category.sarpras_count}</TableCell>
                                                <TableCell className="text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                                                            <DropdownMenuItem onClick={() => openEditModal(category)}>
                                                                <Edit className="mr-2 h-4 w-4" /> Edit
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem
                                                                className="text-red-600 focus:text-red-600"
                                                                onClick={() => handleDelete(category)}
                                                                disabled={category.sarpras_count > 0}
                                                            >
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
                                                Tidak ada kategori ditemukan.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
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
