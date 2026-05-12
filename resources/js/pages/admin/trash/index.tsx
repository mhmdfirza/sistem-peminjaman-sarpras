import { Head, router, usePage } from "@inertiajs/react";
import { useState } from "react";
import AppLayout from "@/layouts/app-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Search, RotateCcw, Trash2, CheckSquare, Square } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { BreadcrumbItem } from "@/types";

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Trash', href: '/admin/trash' },
];

const trashTypes = [
    { value: 'sarpras', label: 'Sarpras' },
    { value: 'category', label: 'Kategori' },
    { value: 'lokasi', label: 'Lokasi' },
    { value: 'departemen', label: 'Departemen' },
    { value: 'user', label: 'User' },
    { value: 'peminjaman', label: 'Peminjaman' },
    { value: 'pengembalian', label: 'Pengembalian' },
];

export default function TrashIndex({ trash, type, filters }: any) {
    const [searchQuery, setSearchQuery] = useState(filters?.search || "");
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [selectedItems, setSelectedItems] = useState<number[]>([]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            route("trash.index"),
            { type, search: searchQuery },
            { preserveState: true }
        );
    };

    const handleTabChange = (value: string) => {
        router.get(route("trash.index"), { type: value }, { preserveState: true });
        setSelectedItems([]);
    };

    const handleRestore = (id: number) => {
        router.post(route("trash.restore", { type, id }), {}, {
            preserveScroll: true,
            onSuccess: () => setSelectedItems(prev => prev.filter(item => item !== id)),
        });
    };

    const handleForceDelete = () => {
        if (!deleteId) return;
        router.delete(route("trash.force-delete", { type, id: deleteId }), {
            preserveScroll: true,
            onSuccess: () => {
                setDeleteId(null);
                setSelectedItems(prev => prev.filter(item => item !== deleteId));
            },
        });
    };

    // Helper to render dynamic columns based on type
    const renderColumns = (item: any) => {
        switch (type) {
            case 'sarpras':
                return (
                    <>
                        <TableCell className="font-medium">{item.nama}</TableCell>
                        <TableCell>{item.kode}</TableCell>
                        <TableCell>{item.lokasi?.nama_lokasi || '-'}</TableCell>
                    </>
                );
            case 'category':
                return <TableCell className="font-medium">{item.nama_kategori}</TableCell>;
            case 'lokasi':
                return (
                    <>
                        <TableCell className="font-medium">{item.nama_lokasi}</TableCell>
                        <TableCell>{item.departemen?.nama_departemen || '-'}</TableCell>
                    </>
                );
            case 'departemen':
                return <TableCell className="font-medium">{item.nama_departemen}</TableCell>;
            case 'user':
                return (
                    <>
                        <TableCell className="font-medium">{item.name}</TableCell>
                        <TableCell>{item.email}</TableCell>
                        <TableCell>{item.role}</TableCell>
                    </>
                );
            case 'peminjaman':
                return (
                    <>
                        <TableCell className="font-medium">{item.kode_peminjaman}</TableCell>
                        <TableCell>{item.user?.name || '-'}</TableCell>
                        <TableCell>{item.sarpras?.nama || '-'}</TableCell>
                    </>
                );
            case 'pengembalian':
                return (
                    <>
                        <TableCell className="font-medium">Peminjaman: {item.peminjaman?.kode_peminjaman || '-'}</TableCell>
                        <TableCell>{format(new Date(item.tgl_pengembalian), "dd MMM yyyy", { locale: id })}</TableCell>
                    </>
                );
            default:
                return <TableCell>-</TableCell>;
        }
    };

    const renderHeaders = () => {
        switch (type) {
            case 'sarpras':
                return (
                    <>
                        <TableHead>Nama</TableHead>
                        <TableHead>Kode</TableHead>
                        <TableHead>Lokasi</TableHead>
                    </>
                );
            case 'category':
                return <TableHead>Nama Kategori</TableHead>;
            case 'lokasi':
                return (
                    <>
                        <TableHead>Nama Lokasi</TableHead>
                        <TableHead>Departemen</TableHead>
                    </>
                );
            case 'departemen':
                return <TableHead>Nama Departemen</TableHead>;
            case 'user':
                return (
                    <>
                        <TableHead>Nama</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                    </>
                );
            case 'peminjaman':
                return (
                    <>
                        <TableHead>Kode</TableHead>
                        <TableHead>Peminjam</TableHead>
                        <TableHead>Barang</TableHead>
                    </>
                );
            case 'pengembalian':
                return (
                    <>
                        <TableHead>Ref. Peminjaman</TableHead>
                        <TableHead>Tgl Kembali</TableHead>
                    </>
                );
            default:
                return <TableHead>Data</TableHead>;
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Trash Management" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4 md:p-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Trash Management</h1>
                    <p className="text-muted-foreground mt-2">
                        Kelola data yang telah dihapus sementara (Soft Delete).
                    </p>
                </div>

                <div className="bg-card rounded-lg border p-4">
                    <Tabs defaultValue={type} onValueChange={handleTabChange} className="space-y-4">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <TabsList className="flex flex-wrap h-auto">
                                {trashTypes.map((t) => (
                                    <TabsTrigger key={t.value} value={t.value}>
                                        {t.label}
                                    </TabsTrigger>
                                ))}
                            </TabsList>

                            <form onSubmit={handleSearch} className="relative w-full sm:w-auto">
                                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Cari data..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-8 w-full sm:w-[250px]"
                                />
                            </form>
                        </div>

                        <TabsContent value={type} className="m-0">
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            {renderHeaders()}
                                            <TableHead>Dihapus Pada</TableHead>
                                            <TableHead>Dihapus Oleh</TableHead>
                                            <TableHead className="text-right">Aksi</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {trash.data.length > 0 ? (
                                            trash.data.map((item: any) => (
                                                <TableRow key={item.id}>
                                                    {renderColumns(item)}
                                                    <TableCell className="text-muted-foreground whitespace-nowrap">
                                                        {item.deleted_at && format(new Date(item.deleted_at), "dd MMM yyyy HH:mm", { locale: id })}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.deletion_log?.user?.name || '-'}
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <div className="flex justify-end gap-2">
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() => handleRestore(item.id)}
                                                                title="Restore"
                                                            >
                                                                <RotateCcw className="h-4 w-4" />
                                                            </Button>
                                                            <Button
                                                                variant="destructive"
                                                                size="sm"
                                                                onClick={() => setDeleteId(item.id)}
                                                                title="Delete Permanently"
                                                            >
                                                                <Trash2 className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell colSpan={6} className="h-24 text-center">
                                                    Tidak ada data sampah.
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </div>

                            {/* Pagination (Simple) */}
                            {trash.links && trash.links.length > 3 && (
                                <div className="flex items-center justify-end space-x-2 py-4">
                                    {trash.links.map((link: any, i: number) => (
                                        <Button
                                            key={i}
                                            variant={link.active ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => link.url && router.get(link.url)}
                                            disabled={!link.url}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ))}
                                </div>
                            )}
                        </TabsContent>
                    </Tabs>
                </div>
            </div>

            <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Apakah Anda yakin?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Tindakan ini tidak dapat dibatalkan. Data akan dihapus secara permanen dari database.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Batal</AlertDialogCancel>
                        <AlertDialogAction onClick={handleForceDelete} className="bg-red-600 hover:bg-red-700">
                            Hapus Permanen
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </AppLayout>
    );
}
