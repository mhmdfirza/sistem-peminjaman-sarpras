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
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import { CheckCircle, XCircle, Clock, LayoutGrid, List, AlertCircle, QrCode, Filter } from "lucide-react";
import { format } from "date-fns";
import { Textarea } from "@/components/ui/textarea";

interface Peminjaman {
    id: number;
    kode_peminjaman: string;
    user: { name: string; role: string };
    sarpras: { nama: string; kode: string; jumlah_stok: number }; // Added jumlah_stok
    lokasi_asal?: { nama: string }; // Optional context
    jumlah: number;
    tgl_pinjam: string;
    tgl_kembali: string; // Changed from tgl_kembali_rencana to match backend
    status: string;
    description?: string; // tujuan_peminjaman usually
    tujuan_peminjaman?: string;
    must_return?: boolean;
    extension_status?: 'pending' | 'approved' | 'rejected' | null;
    alasan_ditolak?: string;
}

interface Props {
    peminjaman: { data: Peminjaman[] };
    filters: {
        status?: string;
        start_date?: string;
        end_date?: string;
        search?: string;
    };
}

export default function PetugasPeminjamanIndex({ peminjaman, filters }: Props) {
    const [viewMode, setViewMode] = useState<"table" | "kanban">("kanban");
    const [approveDialogOpen, setApproveDialogOpen] = useState(false);
    const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<Peminjaman | null>(null);
    const [alasanDitolak, setAlasanDitolak] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [detailOpen, setDetailOpen] = useState(false);

    // Filter State
    const [statusFilter, setStatusFilter] = useState(filters.status || "all");
    const [searchQuery, setSearchQuery] = useState(filters.search || "");
    const [startDate, setStartDate] = useState(filters.start_date || "");
    const [endDate, setEndDate] = useState(filters.end_date || "");
    const [showFilters, setShowFilters] = useState(false);

    const applyFilters = () => {
        router.get(
            route("peminjaman.index"),
            {
                status: statusFilter === "all" ? "" : statusFilter,
                search: searchQuery,
                start_date: startDate,
                end_date: endDate,
            },
            { preserveState: true }
        );
    };

    const resetFilters = () => {
        setStatusFilter("all");
        setSearchQuery("");
        setStartDate("");
        setEndDate("");
        router.get(route("peminjaman.index"));
    };

    const viewDetail = (item: Peminjaman) => {
        setSelectedItem(item);
        setDetailOpen(true);
    };

    // Kanban Columns
    const columns = [
        { id: "pending", title: "Menunggu", filter: (i: Peminjaman) => i.status === "pending" },
        { id: "approved", title: "Siap Diambil", filter: (i: Peminjaman) => i.status === "disetujui" },
        { id: "on_loan", title: "Sedang Dipinjam", filter: (i: Peminjaman) => i.status === "sedang_dipinjam" },
        { id: "returned", title: "Selesai", filter: (i: Peminjaman) => i.status === "selesai" },
        { id: "rejected", title: "Ditolak", filter: (i: Peminjaman) => i.status === "ditolak" },
        { id: "overdue", title: "Terlambat", filter: (i: Peminjaman) => i.status === "terlambat" },
    ];

    const handleAction = (item: Peminjaman, action: 'approve' | 'reject' | 'approve-extension') => {
        setSelectedItem(item);
        if (action === 'approve') setApproveDialogOpen(true);
        if (action === 'reject') setRejectDialogOpen(true);
        if (action === 'approve-extension') approveExtension(item);
    };

    const confirmApprove = () => {
        if (!selectedItem) return;
        setIsSubmitting(true);
        router.post(route("peminjaman.approve", selectedItem.id), {}, {
            onSuccess: () => {
                setApproveDialogOpen(false);
                setSelectedItem(null);
            },
            onFinish: () => {
                setIsSubmitting(false);
            },
        });
    };

    const confirmReject = () => {
        if (!selectedItem || !alasanDitolak) return;
        setIsSubmitting(true);
        router.post(route("peminjaman.reject", selectedItem.id), { alasan_ditolak: alasanDitolak }, {
            onSuccess: () => {
                setRejectDialogOpen(false);
                setSelectedItem(null);
                setAlasanDitolak("");
            },
            onError: (errors) => {
                console.error("Reject Error:", errors);
                alert("Gagal menolak peminjaman. Cek konsol untuk detail.");
            },
            onFinish: () => {
                setIsSubmitting(false);
            },
        });
    };

    const approveExtension = (item: Peminjaman) => {
        if (!confirm("Setujui perpanjangan peminjaman ini?")) return;
        router.post(route("peminjaman.approve-extension", item.id));
    };

    return (
        <AdminLayout>
            <Head title="Manajemen Peminjaman (Petugas)" />
            <div className="flex h-full flex-col gap-4 p-4 md:p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Peminjaman</h1>
                        <p className="text-muted-foreground">Kelola peminjaman di lokasi Anda</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button
                            onClick={() => router.visit(route('qr.scan'))}
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                        >
                            <QrCode className="h-4 w-4 mr-2" /> Scan QR
                        </Button>
                        <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
                            <Button
                                variant={viewMode === "table" ? "secondary" : "ghost"}
                                size="sm"
                                onClick={() => setViewMode("table")}
                            >
                                <List className="h-4 w-4 mr-2" /> Tabel
                            </Button>
                            <Button
                                variant={viewMode === "kanban" ? "secondary" : "ghost"}
                                size="sm"
                                onClick={() => setViewMode("kanban")}
                            >
                                <LayoutGrid className="h-4 w-4 mr-2" /> Kanban
                            </Button>
                        </div>
                    </div>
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
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div>
                                <Label>Status</Label>
                                <Select value={statusFilter} onValueChange={setStatusFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Semua Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">Semua Status</SelectItem>
                                        <SelectItem value="pending">Menunggu</SelectItem>
                                        <SelectItem value="disetujui">Siap Diambil</SelectItem>
                                        <SelectItem value="ditolak">Ditolak</SelectItem>
                                        <SelectItem value="sedang_dipinjam">Dipinjam</SelectItem>
                                        <SelectItem value="selesai">Dikembalikan</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label>Tanggal Mulai</Label>
                                <Input
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                />
                            </div>

                            <div>
                                <Label>Tanggal Akhir</Label>
                                <Input
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                />
                            </div>

                            <div>
                                <Label>Pencarian</Label>
                                <Input
                                    placeholder="Nama peminjam atau barang..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>

                            <div className="md:col-span-4 flex gap-2">
                                <Button onClick={applyFilters}>Terapkan Filter</Button>
                                <Button variant="outline" onClick={resetFilters}>
                                    Reset
                                </Button>
                            </div>
                        </div>
                    )}
                </div>

                {viewMode === "table" ? (
                    <div className="bg-card rounded-lg border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Peminjam</TableHead>
                                    <TableHead>Barang</TableHead>
                                    <TableHead>Tgl Pinjam</TableHead>
                                    <TableHead>Tenggat</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {peminjaman.data.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                                            Tidak ada data peminjaman
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    peminjaman.data.map((item) => (
                                        <TableRow
                                            key={item.id}
                                            onDoubleClick={() => viewDetail(item)}
                                            className="cursor-pointer hover:bg-muted/50"
                                        >
                                            <TableCell>
                                                <div className="font-medium">{item.user.name}</div>
                                                <div className="text-xs text-muted-foreground capitalize">{item.user.role}</div>
                                            </TableCell>
                                            <TableCell>{item.sarpras.nama}</TableCell>
                                            <TableCell>{format(new Date(item.tgl_pinjam), "dd/MM/yyyy")}</TableCell>
                                            <TableCell>
                                                {format(new Date(item.tgl_kembali), "dd/MM/yyyy")}
                                                {item.must_return && <span className="ml-2 text-xs text-red-500 font-bold">(Overdue)</span>}
                                            </TableCell>
                                            <TableCell>
                                                <StatusBadge status={item.status} type="peminjaman" />
                                                {item.extension_status === 'pending' && (
                                                    <div className="mt-1 text-xs text-orange-600 font-medium flex items-center gap-1">
                                                        <Clock className="h-3 w-3" /> Minta Perpanjang
                                                    </div>
                                                )}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex justify-end gap-2">
                                                    {item.status === "pending" && (
                                                        <>
                                                            <Button size="icon" variant="ghost" className="text-green-600" onClick={() => handleAction(item, 'approve')}>
                                                                <CheckCircle className="h-4 w-4" />
                                                            </Button>
                                                            <Button size="icon" variant="ghost" className="text-red-600" onClick={() => handleAction(item, 'reject')}>
                                                                <XCircle className="h-4 w-4" />
                                                            </Button>
                                                        </>
                                                    )}
                                                    {item.extension_status === 'pending' && (
                                                        <Button size="sm" variant="outline" className="text-blue-600 border-blue-200" onClick={() => handleAction(item, 'approve-extension')}>
                                                            Setujui Perpanjang
                                                        </Button>
                                                    )}
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>
                ) : (
                    <div className="flex gap-4 overflow-x-auto pb-4 h-[calc(100vh-200px)]">
                        {columns.map((col) => {
                            const items = peminjaman.data.filter(col.filter);
                            return (
                                <div key={col.id} className="min-w-[300px] bg-slate-50/50 dark:bg-slate-900/50 rounded-lg border flex flex-col h-full">
                                    <div className="p-3 border-b font-semibold bg-white dark:bg-slate-950 rounded-t-lg flex justify-between items-center sticky top-0 z-10">
                                        {col.title}
                                        <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
                                            {items.length}
                                        </span>
                                    </div>
                                    <div className="p-3 flex-1 overflow-y-auto space-y-3">
                                        {items.map((item) => (
                                            <Card
                                                key={item.id}
                                                className="cursor-pointer hover:border-blue-400 transition-colors shadow-sm"
                                                onDoubleClick={() => viewDetail(item)}
                                            >
                                                <CardHeader className="p-3 pb-0">
                                                    <div className="flex justify-between items-start">
                                                        <CardTitle className="text-sm font-medium line-clamp-2">{item.sarpras.nama}</CardTitle>
                                                    </div>
                                                </CardHeader>
                                                <CardContent className="p-3 text-xs space-y-2">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-semibold">{item.user.name}</span>
                                                    </div>
                                                    <div className="text-muted-foreground">
                                                        Due: {format(new Date(item.tgl_kembali), "dd MMM yyyy")}
                                                    </div>
                                                    {item.extension_status === 'pending' && (
                                                        <div className="bg-orange-50 text-orange-700 p-2 rounded border border-orange-200 flex items-center gap-2">
                                                            <AlertCircle className="h-3 w-3" /> Minta Perpanjangan
                                                        </div>
                                                    )}
                                                </CardContent>
                                                <CardFooter className="p-3 pt-0 flex gap-2 justify-end">
                                                    {item.status === 'pending' && (
                                                        <>
                                                            <Button size="sm" variant="outline" className="h-7 text-xs border-green-200 hover:bg-green-50 text-green-700" onClick={() => handleAction(item, 'approve')}>Setujui</Button>
                                                            <Button size="sm" variant="outline" className="h-7 text-xs border-red-200 hover:bg-red-50 text-red-700" onClick={() => handleAction(item, 'reject')}>Tolak</Button>
                                                        </>
                                                    )}
                                                    {item.extension_status === 'pending' && (
                                                        <Button size="sm" className="h-7 text-xs w-full" onClick={() => handleAction(item, 'approve-extension')}>
                                                            Approve Extension
                                                        </Button>
                                                    )}
                                                </CardFooter>
                                            </Card>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Same Dialogs as Admin View */}
            <Dialog open={approveDialogOpen} onOpenChange={setApproveDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Setujui Peminjaman</DialogTitle>
                        <DialogDescription>Setujui peminjaman ini?</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setApproveDialogOpen(false)}>Batal</Button>
                        <Button onClick={confirmApprove} disabled={isSubmitting}>Setujui</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Tolak Peminjaman</DialogTitle>
                        <DialogDescription>Alasan penolakan:</DialogDescription>
                    </DialogHeader>
                    <Textarea value={alasanDitolak} onChange={(e) => setAlasanDitolak(e.target.value)} />
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setRejectDialogOpen(false)}>Batal</Button>
                        <Button variant="destructive" onClick={confirmReject} disabled={isSubmitting}>Tolak</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
            {/* Detail Sheet */}
            <Sheet open={detailOpen} onOpenChange={setDetailOpen}>
                <SheetContent className="sm:max-w-xl overflow-y-auto">
                    <SheetHeader>
                        <SheetTitle>Detail Peminjaman</SheetTitle>
                        <SheetDescription>
                            {selectedItem?.kode_peminjaman}
                        </SheetDescription>
                    </SheetHeader>

                    {selectedItem && (
                        <div className="mt-6 space-y-6">
                            {/* Actions for Waiting Status */}
                            {selectedItem.status === 'pending' && (
                                <div className="flex gap-2 p-4 bg-muted/50 rounded-lg border">
                                    <Button
                                        className="w-full bg-green-600 hover:bg-green-700"
                                        onClick={() => {
                                            if (selectedItem.sarpras.jumlah_stok < selectedItem.jumlah) {
                                                if (!confirm("Stok barang kurang dari permintaan. Tetap lanjutkan?")) return;
                                            }
                                            // Close sheet and open dialog
                                            setDetailOpen(false);
                                            handleAction(selectedItem, 'approve');
                                        }}
                                        disabled={isSubmitting}
                                    >
                                        <CheckCircle className="mr-2 h-4 w-4" />
                                        Setujui
                                    </Button>
                                    <Button
                                        variant="destructive"
                                        className="w-full"
                                        onClick={() => {
                                            setDetailOpen(false);
                                            handleAction(selectedItem, 'reject');
                                        }}
                                        disabled={isSubmitting}
                                    >
                                        <XCircle className="mr-2 h-4 w-4" />
                                        Tolak
                                    </Button>
                                </div>
                            )}

                            {/* Peminjam Info */}
                            <div className="space-y-3">
                                <h3 className="font-semibold">Informasi Peminjam</h3>
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div>
                                        <span className="text-muted-foreground">Nama:</span>
                                        <p className="font-medium">{selectedItem.user.name}</p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Role:</span>
                                        <p className="font-medium capitalize">
                                            {selectedItem.user.role}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Barang Info */}
                            <div className="space-y-3">
                                <h3 className="font-semibold">Informasi Barang</h3>
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div>
                                        <span className="text-muted-foreground">Nama:</span>
                                        <p className="font-medium">{selectedItem.sarpras.nama}</p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Kode:</span>
                                        <p className="font-mono text-sm">
                                            {selectedItem.sarpras.kode}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Jumlah Dipinjam:</span>
                                        <p className="font-medium">{selectedItem.jumlah}</p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Stok Tersedia:</span>
                                        <p className={`font-medium ${selectedItem.sarpras.jumlah_stok < selectedItem.jumlah ? 'text-red-600 font-bold' : 'text-green-600'}`}>
                                            {selectedItem.sarpras.jumlah_stok} Unit
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Tanggal Info */}
                            <div className="space-y-3">
                                <h3 className="font-semibold">Waktu Peminjaman</h3>
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div>
                                        <span className="text-muted-foreground">Tgl Pinjam:</span>
                                        <p className="font-medium">
                                            {format(new Date(selectedItem.tgl_pinjam), "dd MMMM yyyy")}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Tgl Kembali:</span>
                                        <p className="font-medium">
                                            {format(
                                                new Date(selectedItem.tgl_kembali),
                                                "dd MMMM yyyy"
                                            )}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Tujuan */}
                            {(selectedItem.tujuan_peminjaman || selectedItem.description) && (
                                <div className="space-y-3">
                                    <h3 className="font-semibold">Tujuan Peminjaman</h3>
                                    <p className="text-sm border p-3 rounded-md bg-slate-50">
                                        {selectedItem.tujuan_peminjaman || selectedItem.description}
                                    </p>
                                </div>
                            )}

                            {/* Status */}
                            <div className="space-y-3">
                                <h3 className="font-semibold">Status</h3>
                                <StatusBadge status={selectedItem.status} type="peminjaman" />
                            </div>
                        </div>
                    )}
                </SheetContent>
            </Sheet>

        </AdminLayout>
    );
}
