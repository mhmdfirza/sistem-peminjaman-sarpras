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
import { Eye, CheckCircle, XCircle, QrCode, Filter } from "lucide-react";
import { format } from "date-fns";

interface User {
    id: number;
    name: string;
    role: string;
}

interface Sarpras {
    id: number;
    nama: string;
    kode: string;
}

interface Lokasi {
    id: number;
    nama: string;
}

interface Peminjaman {
    id: number;
    kode_peminjaman: string;
    user: User;
    sarpras: Sarpras;
    lokasi_asal: Lokasi;
    jumlah: number;
    tgl_pinjam: string;
    tgl_kembali_rencana: string;
    tgl_kembali_actual?: string;
    status: string;
    tujuan_peminjaman?: string;
    alasan_ditolak?: string;
    petugas?: User;
}

interface Props {
    peminjaman: {
        data: Peminjaman[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    filters: {
        status?: string;
        start_date?: string;
        end_date?: string;
        search?: string;
    };
}

export default function PeminjamanIndex({ peminjaman, filters }: Props) {
    const [selectedPeminjaman, setSelectedPeminjaman] = useState<Peminjaman | null>(null);
    const [detailOpen, setDetailOpen] = useState(false);
    const [approveDialogOpen, setApproveDialogOpen] = useState(false);
    const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
    const [alasanDitolak, setAlasanDitolak] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Filters state
    const [statusFilter, setStatusFilter] = useState(filters.status || "");
    const [searchQuery, setSearchQuery] = useState(filters.search || "");
    const [startDate, setStartDate] = useState(filters.start_date || "");
    const [endDate, setEndDate] = useState(filters.end_date || "");
    const [showFilters, setShowFilters] = useState(false);

    const applyFilters = () => {
        router.get(
            route("peminjaman.index"),
            {
                status: statusFilter,
                search: searchQuery,
                start_date: startDate,
                end_date: endDate,
            },
            { preserveState: true }
        );
    };

    const resetFilters = () => {
        setStatusFilter("");
        setSearchQuery("");
        setStartDate("");
        setEndDate("");
        router.get(route("peminjaman.index"));
    };

    const handleApprove = (item: Peminjaman) => {
        setSelectedPeminjaman(item);
        setApproveDialogOpen(true);
    };

    const confirmApprove = () => {
        if (!selectedPeminjaman) return;
        setIsSubmitting(true);
        router.post(
            route("peminjaman.approve", selectedPeminjaman.id),
            {},
            {
                onFinish: () => {
                    setIsSubmitting(false);
                    setApproveDialogOpen(false);
                    setSelectedPeminjaman(null);
                },
            }
        );
    };

    const handleReject = (item: Peminjaman) => {
        setSelectedPeminjaman(item);
        setRejectDialogOpen(true);
    };

    const confirmReject = () => {
        if (!selectedPeminjaman || !alasanDitolak.trim()) return;
        setIsSubmitting(true);
        router.post(
            route("peminjaman.reject", selectedPeminjaman.id),
            { alasan_ditolak: alasanDitolak },
            {
                onFinish: () => {
                    setIsSubmitting(false);
                    setRejectDialogOpen(false);
                    setSelectedPeminjaman(null);
                    setAlasanDitolak("");
                },
            }
        );
    };

    const viewDetail = (item: Peminjaman) => {
        setSelectedPeminjaman(item);
        setDetailOpen(true);
    };

    return (
        <AdminLayout>
            <Head title="Manajemen Peminjaman" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4 md:p-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight px-2 mt-2 py-2">Manajemen Peminjaman</h1>
                    <p className="text-muted-foreground mt-2 py-2">
                        Kelola seluruh permintaan peminjaman sarpras sekolah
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
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div>
                                <Label>Status</Label>
                                <Select value={statusFilter} onValueChange={setStatusFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Semua Status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="">Semua Status</SelectItem>
                                        <SelectItem value="menunggu">Menunggu</SelectItem>
                                        <SelectItem value="disetujui">Disetujui</SelectItem>
                                        <SelectItem value="ditolak">Ditolak</SelectItem>
                                        <SelectItem value="dipinjam">Dipinjam</SelectItem>
                                        <SelectItem value="dikembalikan">Dikembalikan</SelectItem>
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

                {/* Table */}
                <div className="bg-card rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Kode</TableHead>
                                <TableHead>Peminjam</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Barang</TableHead>
                                <TableHead>Jumlah</TableHead>
                                <TableHead>Tgl Pinjam</TableHead>
                                <TableHead>Tgl Kembali</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {peminjaman.data.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={9} className="text-center py-8 text-muted-foreground">
                                        Tidak ada data peminjaman
                                    </TableCell>
                                </TableRow>
                            ) : (
                                peminjaman.data.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-mono text-sm">
                                            {item.kode_peminjaman}
                                        </TableCell>
                                        <TableCell>{item.user.name}</TableCell>
                                        <TableCell>
                                            <span className="capitalize text-sm text-muted-foreground">
                                                {item.user.role}
                                            </span>
                                        </TableCell>
                                        <TableCell>{item.sarpras.nama}</TableCell>
                                        <TableCell>{item.jumlah}</TableCell>
                                        <TableCell>
                                            {format(new Date(item.tgl_pinjam), "dd/MM/yyyy")}
                                        </TableCell>
                                        <TableCell>
                                            {format(new Date(item.tgl_kembali_rencana), "dd/MM/yyyy")}
                                        </TableCell>
                                        <TableCell>
                                            <StatusBadge status={item.status} type="peminjaman" />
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
                                                {item.status === "menunggu" && (
                                                    <>
                                                        <Button
                                                            size="sm"
                                                            variant="ghost"
                                                            className="text-green-600 hover:text-green-700"
                                                            onClick={() => handleApprove(item)}
                                                        >
                                                            <CheckCircle className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="ghost"
                                                            className="text-red-600 hover:text-red-700"
                                                            onClick={() => handleReject(item)}
                                                        >
                                                            <XCircle className="h-4 w-4" />
                                                        </Button>
                                                    </>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>

                    {/* Pagination */}
                    {peminjaman.last_page > 1 && (
                        <div className="border-t p-4 flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                                Menampilkan {peminjaman.data.length} dari {peminjaman.total} data
                            </div>
                            <div className="flex gap-2">
                                {Array.from({ length: peminjaman.last_page }, (_, i) => i + 1).map(
                                    (page) => (
                                        <Button
                                            key={page}
                                            size="sm"
                                            variant={page === peminjaman.current_page ? "default" : "outline"}
                                            onClick={() =>
                                                router.get(route("peminjaman.index", { page }))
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
                        <SheetTitle>Detail Peminjaman</SheetTitle>
                        <SheetDescription>
                            {selectedPeminjaman?.kode_peminjaman}
                        </SheetDescription>
                    </SheetHeader>

                    {selectedPeminjaman && (
                        <div className="mt-6 space-y-6">
                            {/* Peminjam Info */}
                            <div className="space-y-3">
                                <h3 className="font-semibold">Informasi Peminjam</h3>
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div>
                                        <span className="text-muted-foreground">Nama:</span>
                                        <p className="font-medium">{selectedPeminjaman.user.name}</p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Role:</span>
                                        <p className="font-medium capitalize">
                                            {selectedPeminjaman.user.role}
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
                                        <p className="font-medium">{selectedPeminjaman.sarpras.nama}</p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Kode:</span>
                                        <p className="font-mono text-sm">
                                            {selectedPeminjaman.sarpras.kode}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Jumlah:</span>
                                        <p className="font-medium">{selectedPeminjaman.jumlah}</p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Lokasi:</span>
                                        <p className="font-medium">
                                            {selectedPeminjaman.lokasi_asal.nama}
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
                                            {format(new Date(selectedPeminjaman.tgl_pinjam), "dd MMMM yyyy")}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Tgl Kembali:</span>
                                        <p className="font-medium">
                                            {format(
                                                new Date(selectedPeminjaman.tgl_kembali_rencana),
                                                "dd MMMM yyyy"
                                            )}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Tujuan */}
                            {selectedPeminjaman.tujuan_peminjaman && (
                                <div className="space-y-3">
                                    <h3 className="font-semibold">Tujuan Peminjaman</h3>
                                    <p className="text-sm">{selectedPeminjaman.tujuan_peminjaman}</p>
                                </div>
                            )}

                            {/* Status */}
                            <div className="space-y-3">
                                <h3 className="font-semibold">Status</h3>
                                <StatusBadge status={selectedPeminjaman.status} type="peminjaman" />
                            </div>

                            {/* Alasan Ditolak */}
                            {selectedPeminjaman.alasan_ditolak && (
                                <div className="space-y-3">
                                    <h3 className="font-semibold text-red-600">Alasan Penolakan</h3>
                                    <p className="text-sm bg-red-50 p-3 rounded border border-red-200">
                                        {selectedPeminjaman.alasan_ditolak}
                                    </p>
                                </div>
                            )}

                            {/* Petugas */}
                            {selectedPeminjaman.petugas && (
                                <div className="space-y-3">
                                    <h3 className="font-semibold">Diproses Oleh</h3>
                                    <p className="text-sm">{selectedPeminjaman.petugas.name}</p>
                                </div>
                            )}
                        </div>
                    )}
                </SheetContent>
            </Sheet>

            {/* Approve Dialog */}
            <Dialog open={approveDialogOpen} onOpenChange={setApproveDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Setujui Peminjaman</DialogTitle>
                        <DialogDescription>
                            Apakah Anda yakin ingin menyetujui peminjaman ini?
                        </DialogDescription>
                    </DialogHeader>
                    {selectedPeminjaman && (
                        <div className="space-y-2 text-sm">
                            <p>
                                <span className="font-medium">Peminjam:</span>{" "}
                                {selectedPeminjaman.user.name}
                            </p>
                            <p>
                                <span className="font-medium">Barang:</span>{" "}
                                {selectedPeminjaman.sarpras.nama}
                            </p>
                            <p>
                                <span className="font-medium">Jumlah:</span>{" "}
                                {selectedPeminjaman.jumlah}
                            </p>
                        </div>
                    )}
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setApproveDialogOpen(false)}
                            disabled={isSubmitting}
                        >
                            Batal
                        </Button>
                        <Button onClick={confirmApprove} disabled={isSubmitting}>
                            {isSubmitting ? "Memproses..." : "Ya, Setujui"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Reject Dialog */}
            <Dialog open={rejectDialogOpen} onOpenChange={setRejectDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Tolak Peminjaman</DialogTitle>
                        <DialogDescription>
                            Berikan alasan penolakan (minimal 10 karakter)
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <Textarea
                            placeholder="Contoh: Stok tidak tersedia untuk tanggal yang diminta"
                            value={alasanDitolak}
                            onChange={(e) => setAlasanDitolak(e.target.value)}
                            rows={4}
                        />
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => {
                                setRejectDialogOpen(false);
                                setAlasanDitolak("");
                            }}
                            disabled={isSubmitting}
                        >
                            Batal
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={confirmReject}
                            disabled={isSubmitting || alasanDitolak.length < 10}
                        >
                            {isSubmitting ? "Memproses..." : "Ya, Tolak"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </AdminLayout>
    );
}
