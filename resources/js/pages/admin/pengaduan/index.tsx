import { Head, router } from "@inertiajs/react";
import { useState } from "react";
import AdminLayout from "@/layouts/admin-layout";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Eye, Filter, MessageSquare } from "lucide-react";
import { format } from "date-fns";

interface User {
    name: string;
}

interface CatatanPengaduan {
    id: number;
    catatan: string;
    created_at: string;
    user: User;
}

interface Pengaduan {
    id: number;
    user: User;
    judul: string;
    deskripsi: string;
    lokasi?: string;
    jenis_sarpras?: string;
    foto_url?: string;
    status: string;
    created_at: string;
    updated_at: string;
    petugas?: User;
    catatan_pengaduan: CatatanPengaduan[];
}

interface Props {
    pengaduan: {
        data: Pengaduan[];
        current_page: number;
        last_page: number;
        total: number;
    };
    filters: {
        status?: string;
        search?: string;
    };
}

export default function PengaduanManage({ pengaduan, filters }: Props) {
    const [selectedItem, setSelectedItem] = useState<Pengaduan | null>(null);
    const [detailOpen, setDetailOpen] = useState(false);
    const [statusDialogOpen, setStatusDialogOpen] = useState(false);
    const [noteDialogOpen, setNoteDialogOpen] = useState(false);
    const [newStatus, setNewStatus] = useState("");
    const [newNote, setNewNote] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Filters
    const [statusFilter, setStatusFilter] = useState(filters.status || "");
    const [searchQuery, setSearchQuery] = useState(filters.search || "");
    const [showFilters, setShowFilters] = useState(false);

    const applyFilters = () => {
        router.get(
            route("pengaduan.manage"),
            { status: statusFilter, search: searchQuery },
            { preserveState: true }
        );
    };

    const resetFilters = () => {
        setStatusFilter("");
        setSearchQuery("");
        router.get(route("pengaduan.manage"));
    };

    const viewDetail = (item: Pengaduan) => {
        setSelectedItem(item);
        setDetailOpen(true);
    };

    const handleUpdateStatus = (item: Pengaduan) => {
        setSelectedItem(item);
        setNewStatus(item.status);
        setStatusDialogOpen(true);
    };

    const confirmUpdateStatus = () => {
        if (!selectedItem || !newStatus) return;
        setIsSubmitting(true);
        router.put(
            route("pengaduan.update-status", selectedItem.id),
            { status: newStatus },
            {
                onFinish: () => {
                    setIsSubmitting(false);
                    setStatusDialogOpen(false);
                    setNewStatus("");
                },
            }
        );
    };

    const handleAddNote = (item: Pengaduan) => {
        setSelectedItem(item);
        setNoteDialogOpen(true);
    };

    const confirmAddNote = () => {
        if (!selectedItem || !newNote.trim()) return;
        setIsSubmitting(true);
        router.post(
            route("pengaduan.add-note", selectedItem.id),
            { catatan: newNote },
            {
                onFinish: () => {
                    setIsSubmitting(false);
                    setNoteDialogOpen(false);
                    setNewNote("");
                },
            }
        );
    };

    return (
        <AdminLayout>
            <Head title="Manajemen Pengaduan" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4 md:p-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Manajemen Pengaduan</h1>
                    <p className="text-muted-foreground mt-2">
                        Kelola pengaduan dan keluhan dari pengguna
                    </p>
                </div>

                {/* Filter Bar */}
                <div className="bg-card rounded-lg border p-4 space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Filter className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">Filter</span>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            {showFilters ? "Sembunyikan" : "Tampilkan"}
                        </Button>
                    </div>

                    {showFilters && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label>Status</Label>
                                <Select value={statusFilter} onValueChange={setStatusFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Semua Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="">Semua Status</SelectItem>
                                        <SelectItem value="baru">Baru</SelectItem>
                                        <SelectItem value="diproses">Diproses</SelectItem>
                                        <SelectItem value="selesai">Selesai</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label>Pencarian</Label>
                                <Input
                                    placeholder="Judul atau nama pelapor..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>

                            <div className="md:col-span-2 flex gap-2">
                                <Button onClick={applyFilters}>Terapkan Filter</Button>
                                <Button variant="outline" onClick={resetFilters}>
                                    Reset
                                </Button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Table */}
                <div className="bg-card rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Pelapor</TableHead>
                                <TableHead>Judul</TableHead>
                                <TableHead>Jenis Sarpras</TableHead>
                                <TableHead>Tanggal</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Petugas</TableHead>
                                <TableHead className="text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {pengaduan.data.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={7}
                                        className="text-center py-8 text-muted-foreground"
                                    >
                                        Tidak ada data pengaduan
                                    </TableCell>
                                </TableRow>
                            ) : (
                                pengaduan.data.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>{item.user.name}</TableCell>
                                        <TableCell className="max-w-xs truncate">{item.judul}</TableCell>
                                        <TableCell>{item.jenis_sarpras || "-"}</TableCell>
                                        <TableCell>
                                            {format(new Date(item.created_at), "dd/MM/yyyy")}
                                        </TableCell>
                                        <TableCell>
                                            <StatusBadge status={item.status || "baru"} type="pengaduan" />
                                        </TableCell>
                                        <TableCell>
                                            {item.petugas ? item.petugas.name : "-"}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() => viewDetail(item)}
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() => handleAddNote(item)}
                                                >
                                                    <MessageSquare className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>

                    {/* Pagination */}
                    {pengaduan.last_page > 1 && (
                        <div className="border-t p-4 flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                                Menampilkan {pengaduan.data.length} dari {pengaduan.total} data
                            </div>
                            <div className="flex gap-2">
                                {Array.from({ length: pengaduan.last_page }, (_, i) => i + 1).map(
                                    (page) => (
                                        <Button
                                            key={page}
                                            size="sm"
                                            variant={
                                                page === pengaduan.current_page ? "default" : "outline"
                                            }
                                            onClick={() =>
                                                router.get(route("pengaduan.manage", { page }))
                                            }
                                        >
                                            {page}
                                        </Button>
                                    )
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Detail Sheet */}
            <Sheet open={detailOpen} onOpenChange={setDetailOpen}>
                <SheetContent className="sm:max-w-xl overflow-y-auto">
                    <SheetHeader>
                        <SheetTitle>Detail Pengaduan</SheetTitle>
                        <SheetDescription>#{selectedItem?.id}</SheetDescription>
                    </SheetHeader>

                    {selectedItem && (
                        <div className="mt-6 space-y-6">
                            {/* Pelapor Info */}
                            <div className="space-y-3">
                                <h3 className="font-semibold">Informasi Pelapor</h3>
                                <div className="text-sm">
                                    <p className="font-medium">{selectedItem.user.name}</p>
                                    <p className="text-muted-foreground">
                                        {format(new Date(selectedItem.created_at), "dd MMMM yyyy, HH:mm")}
                                    </p>
                                </div>
                            </div>

                            {/* Pengaduan Detail */}
                            <div className="space-y-3">
                                <h3 className="font-semibold">Detail Pengaduan</h3>
                                <div className="space-y-2 text-sm">
                                    <div>
                                        <span className="text-muted-foreground">Judul:</span>
                                        <p className="font-medium">{selectedItem.judul}</p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Deskripsi:</span>
                                        <p className="mt-1">{selectedItem.deskripsi}</p>
                                    </div>
                                    {selectedItem.jenis_sarpras && (
                                        <div>
                                            <span className="text-muted-foreground">Jenis Sarpras:</span>
                                            <p className="font-medium">{selectedItem.jenis_sarpras}</p>
                                        </div>
                                    )}
                                    {selectedItem.lokasi && (
                                        <div>
                                            <span className="text-muted-foreground">Lokasi:</span>
                                            <p className="font-medium">{selectedItem.lokasi}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Foto */}
                            {selectedItem.foto_url && (
                                <div className="space-y-3">
                                    <h3 className="font-semibold">Foto Bukti</h3>
                                    <img
                                        src={`/storage/${selectedItem.foto_url}`}
                                        alt="Foto pengaduan"
                                        className="w-full rounded-lg border"
                                    />
                                </div>
                            )}

                            {/* Status */}
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-semibold">Status</h3>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => handleUpdateStatus(selectedItem)}
                                    >
                                        Ubah Status
                                    </Button>
                                </div>
                                <StatusBadge status={selectedItem.status} type="pengaduan" />
                            </div>

                            {/* Timeline Catatan */}
                            <div className="space-y-3">
                                <h3 className="font-semibold">Riwayat Tanggapan</h3>
                                {selectedItem.catatan_pengaduan.length === 0 ? (
                                    <p className="text-sm text-muted-foreground">
                                        Belum ada tanggapan
                                    </p>
                                ) : (
                                    <div className="space-y-3">
                                        {selectedItem.catatan_pengaduan.map((catatan) => (
                                            <div
                                                key={catatan.id}
                                                className="bg-muted p-3 rounded-lg space-y-1"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm font-medium">
                                                        {catatan.user.name}
                                                    </span>
                                                    <span className="text-xs text-muted-foreground">
                                                        {format(new Date(catatan.created_at), "dd/MM HH:mm")}
                                                    </span>
                                                </div>
                                                <p className="text-sm">{catatan.catatan}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Add Note Button */}
                            <Button
                                className="w-full"
                                onClick={() => handleAddNote(selectedItem)}
                            >
                                <MessageSquare className="h-4 w-4 mr-2" />
                                Tambah Tanggapan
                            </Button>
                        </div>
                    )}
                </SheetContent>
            </Sheet>

            {/* Update Status Dialog */}
            <Dialog open={statusDialogOpen} onOpenChange={setStatusDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Ubah Status Pengaduan</DialogTitle>
                        <DialogDescription>
                            Pilih status baru untuk pengaduan ini
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <Select value={newStatus} onValueChange={setNewStatus}>
                            <SelectTrigger>
                                <SelectValue placeholder="Pilih status..." />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="baru">Baru</SelectItem>
                                <SelectItem value="diproses">Diproses</SelectItem>
                                <SelectItem value="selesai">Selesai</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setStatusDialogOpen(false)}
                            disabled={isSubmitting}
                        >
                            Batal
                        </Button>
                        <Button
                            onClick={confirmUpdateStatus}
                            disabled={isSubmitting || !newStatus}
                        >
                            {isSubmitting ? "Memproses..." : "Simpan"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Add Note Dialog */}
            <Dialog open={noteDialogOpen} onOpenChange={setNoteDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Tambah Tanggapan</DialogTitle>
                        <DialogDescription>
                            Berikan tanggapan atau update terkait pengaduan ini
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <Textarea
                            placeholder="Tulis tanggapan Anda..."
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            rows={4}
                        />
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => {
                                setNoteDialogOpen(false);
                                setNewNote("");
                            }}
                            disabled={isSubmitting}
                        >
                            Batal
                        </Button>
                        <Button
                            onClick={confirmAddNote}
                            disabled={isSubmitting || newNote.trim().length < 5}
                        >
                            {isSubmitting ? "Menyimpan..." : "Simpan Tanggapan"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </AdminLayout>
    );
}
