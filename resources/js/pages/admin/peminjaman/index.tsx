
import { Head, router, usePage } from "@inertiajs/react";
import { useState } from "react";
import AdminLayout from "@/layouts/admin-layout";
import AppLayout from "@/layouts/app-layout"; // Import AppLayout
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
import { QRCodeSVG } from 'qrcode.react';

interface User {
    id: number;
    name: string;
    role: string;
}

interface Sarpras {
    id: number;
    nama: string;
    kode: string;
    jumlah_stok: number;
}

interface Lokasi {
    id: number;
    nama: string;
}

interface QrCodeData {
    token: string;
    type: string;
}

interface Peminjaman {
    id: number;
    kode_peminjaman: string;
    user: User;
    sarpras: Sarpras;
    lokasi_asal?: Lokasi;
    lokasiAsal?: Lokasi;
    jumlah: number;
    tgl_pinjam: string;
    tgl_kembali: string;
    tgl_kembali_actual?: string;
    status: string;
    tujuan_peminjaman?: string;
    alasan_ditolak?: string;
    petugas?: User;
    qr_code_pickup?: string | null;
    qr_code_return?: string | null;
    pickup_qr_code?: QrCodeData | null;
    return_qr_code?: QrCodeData | null;
    extension_requested?: boolean;
    extension_new_return_date?: string;
    extension_rejection_reason?: string;
    return_qr_code_data?: QrCodeData | null;
}

/**
 * Type definitions for Inertia props received from `PeminjamanController::index()`.
 * The `peminjaman` prop contains a paginated result set.
 */
interface Props {
    peminjaman: {
        data: Peminjaman[];
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
    /** Active filter values passed back from backend to pre-populate filter inputs */
    filters: {
        status?: string;
        start_date?: string;
        end_date?: string;
        search?: string;
    };
}

/**
 * Loan management page shared by Admin, Petugas, and User roles.
 *
 * **Dual-Role Rendering**:
 * - Admin/Petugas: Uses `AdminLayout`, sees all loans, has Approve/Reject buttons.
 * - User/Guru/Murid: Uses `AppLayout`, sees only their own loans, has QR display buttons.
 * - Layout is selected dynamically at render time: `const Layout = isUser ? AppLayout : AdminLayout`.
 *
 * **State Management**:
 * - `selectedPeminjaman`: The single loan record currently being acted on (approve, reject, view detail, etc.).
 * - `isSubmitting`: Disables all action buttons during async POST to prevent double-submit.
 * - Filters are applied via Inertia `router.get()` with `preserveState: true` to retain scroll position.
 *
 * **Action Flows**:
 * - **Approve**: Opens confirmation dialog → POST to `peminjaman.approve` → backend allocates units & generates pickup QR.
 * - **Reject**: Requires rejection reason text → POST to `peminjaman.reject`.
 * - **Extension Approve/Reject**: Separate dialogs for handling extension requests (flagged by `extension_requested`).
 * - **QR Display**: Renders `QRCodeSVG` component with the token from `pickup_qr_code` or `return_qr_code_data`.
 */
export default function PeminjamanIndex({ peminjaman, filters }: Props) {
    const [selectedPeminjaman, setSelectedPeminjaman] = useState<Peminjaman | null>(null);
    const [detailOpen, setDetailOpen] = useState(false);
    const [approveDialogOpen, setApproveDialogOpen] = useState(false);
    const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
    const [alasanDitolak, setAlasanDitolak] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // --- Filter State (pre-populated from backend props to survive page reloads) ---
    const [statusFilter, setStatusFilter] = useState(filters.status || "");
    const [searchQuery, setSearchQuery] = useState(filters.search || "");
    const [startDate, setStartDate] = useState(filters.start_date || "");
    const [endDate, setEndDate] = useState(filters.end_date || "");
    const [showFilters, setShowFilters] = useState(false);

    // QR Code Dialog state
    const [qrDialogOpen, setQrDialogOpen] = useState(false);
    const [qrType, setQrType] = useState<'pickup' | 'return'>('pickup');

    // Extension Dialog state
    const [extensionDialogOpen, setExtensionDialogOpen] = useState(false);
    const [extensionDate, setExtensionDate] = useState("");

    // Extension Approval/Rejection State
    const [extensionApproveDialogOpen, setExtensionApproveDialogOpen] = useState(false);
    const [extensionRejectDialogOpen, setExtensionRejectDialogOpen] = useState(false);
    const [extensionRejectionReason, setExtensionRejectionReason] = useState("");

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
                onSuccess: () => {
                    setApproveDialogOpen(false);
                    setSelectedPeminjaman(null);
                },
                onError: (errors) => {
                    console.error("Approve Error:", errors);
                    alert(errors.message || "Gagal menyetujui peminjaman. Stok mungkin tidak mencukupi.");
                },
                onFinish: () => {
                    setIsSubmitting(false);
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
                onSuccess: () => {
                    setRejectDialogOpen(false);
                    setSelectedPeminjaman(null);
                    setAlasanDitolak("");
                },
                onError: (errors) => {
                    console.error("Reject Error:", errors);
                    alert("Gagal menolak peminjaman. Cek konsol untuk detail.");
                },
                onFinish: () => {
                    setIsSubmitting(false);
                },
            }
        );
    };

    const viewDetail = (item: Peminjaman) => {
        setSelectedPeminjaman(item);
        setDetailOpen(true);
    };

    const handleExtensionRequest = (item: Peminjaman) => {
        setSelectedPeminjaman(item);
        setExtensionDialogOpen(true);
    };

    const submitExtensionRequest = () => {
        if (!selectedPeminjaman || !extensionDate) return;
        setIsSubmitting(true);
        router.post(
            route("peminjaman.extend", selectedPeminjaman.id),
            { new_return_date: extensionDate },
            {
                onSuccess: () => {
                    setExtensionDialogOpen(false);
                    setSelectedPeminjaman(null);
                    setExtensionDate("");
                },
                onError: (errors) => {
                    console.error("Extension Request Error:", errors);
                    alert(errors.message || "Gagal mengajukan perpanjangan.");
                },
                onFinish: () => setIsSubmitting(false),
            }
        );
    };

    const handleExtensionApprove = (item: Peminjaman) => {
        setSelectedPeminjaman(item);
        setExtensionApproveDialogOpen(true);
    };

    const confirmExtensionApprove = () => {
        if (!selectedPeminjaman) return;
        setIsSubmitting(true);
        router.post(
            route("peminjaman.approve-extension", selectedPeminjaman.id),
            {},
            {
                onSuccess: () => {
                    setExtensionApproveDialogOpen(false);
                    setSelectedPeminjaman(null);
                },
                onError: (errors) => {
                    console.error("Extension Approve Error:", errors);
                    alert(errors.message || "Gagal menyetujui perpanjangan.");
                },
                onFinish: () => setIsSubmitting(false),
            }
        );
    };

    const handleExtensionReject = (item: Peminjaman) => {
        setSelectedPeminjaman(item);
        setExtensionRejectDialogOpen(true);
    };

    const confirmExtensionReject = () => {
        if (!selectedPeminjaman || !extensionRejectionReason) return;
        setIsSubmitting(true);
        router.post(
            route("peminjaman.reject-extension", selectedPeminjaman.id),
            { rejection_reason: extensionRejectionReason },
            {
                onSuccess: () => {
                    setExtensionRejectDialogOpen(false);
                    setSelectedPeminjaman(null);
                    setExtensionRejectionReason("");
                },
                onError: (errors) => {
                    console.error("Extension Reject Error:", errors);
                    alert(errors.message || "Gagal menolak perpanjangan.");
                },
                onFinish: () => setIsSubmitting(false),
            }
        );
    };

    const showQR = (item: Peminjaman, type: 'pickup' | 'return') => {
        setSelectedPeminjaman(item);
        setQrType(type);
        setQrDialogOpen(true);
    };

    const { auth } = usePage().props as any;
    const isUser = auth.user.role === 'user';
    const Layout = isUser ? AppLayout : AdminLayout;

    return (
        <Layout breadcrumbs={[{ title: 'Peminjaman', href: route('peminjaman.index') }]}>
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
                                            {item.extension_requested && (
                                                <span className="ml-2 inline-flex items-center rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-800">
                                                    Ext. Req
                                                </span>
                                            )}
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
                                            {format(new Date(item.tgl_kembali), "dd/MM/yyyy")}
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
                                                {/* Actions for Admin/Petugas */}
                                                {(auth.user.role === 'admin' || auth.user.role === 'petugas') && (
                                                    <>
                                                        {item.status === "pending" && !item.extension_requested && (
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

                                                        {item.status === "pending" && item.extension_requested && (
                                                            <>
                                                                <Button
                                                                    size="sm"
                                                                    variant="ghost"
                                                                    className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                                                    onClick={() => handleExtensionApprove(item)}
                                                                    title="Setujui Perpanjangan"
                                                                >
                                                                    <CheckCircle className="h-4 w-4" />
                                                                </Button>
                                                                <Button
                                                                    size="sm"
                                                                    variant="ghost"
                                                                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                                                    onClick={() => handleExtensionReject(item)}
                                                                    title="Tolak Perpanjangan"
                                                                >
                                                                    <XCircle className="h-4 w-4" />
                                                                </Button>
                                                            </>
                                                        )}

                                                        {/* QR Code buttons */}
                                                        {(item.pickup_qr_code || item.qr_code_pickup) && (item.status === 'disetujui') && (
                                                            <Button
                                                                size="sm"
                                                                variant="ghost"
                                                                className="text-blue-600 hover:text-blue-700"
                                                                onClick={() => showQR(item, 'pickup')}
                                                                title="QR Pengambilan"
                                                            >
                                                                <QrCode className="h-4 w-4" />
                                                            </Button>
                                                        )}

                                                        {(item.return_qr_code_data || item.qr_code_return) && (item.status === 'sedang_dipinjam' || item.status === 'terlambat') && (
                                                            <Button
                                                                size="sm"
                                                                variant="ghost"
                                                                className="text-purple-600 hover:text-purple-700"
                                                                onClick={() => showQR(item, 'return')}
                                                                title="QR Pengembalian"
                                                            >
                                                                <QrCode className="h-4 w-4" />
                                                            </Button>
                                                        )}
                                                    </>
                                                )}

                                                {/* Actions for User */}
                                                {(auth.user.role === 'user' || auth.user.role === 'murid' || auth.user.role === 'guru') && (
                                                    <div className="flex gap-2">
                                                        {item.status === 'disetujui' && (
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                className="flex items-center gap-2 text-blue-600 border-blue-200 hover:bg-blue-50"
                                                                onClick={() => showQR(item, 'pickup')}
                                                            >
                                                                <QrCode className="h-4 w-4" />
                                                                <span className="hidden sm:inline">Ambil</span>
                                                            </Button>
                                                        )}
                                                        {(item.status === 'sedang_dipinjam' || item.status === 'terlambat' || item.status === 'dikembalikan_sebagian') && (
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                className="flex items-center gap-2 text-purple-600 border-purple-200 hover:bg-purple-50"
                                                                onClick={() => showQR(item, 'return')}
                                                            >
                                                                <QrCode className="h-4 w-4" />
                                                                <span className="hidden sm:inline">Kembalikan</span>
                                                            </Button>
                                                        )}
                                                        {/* Request Extension Button */}
                                                        {item.status === 'terlambat' && !item.extension_requested && (
                                                            <Button
                                                                size="sm"
                                                                variant="outline"
                                                                className="text-blue-600 border-blue-200 hover:bg-blue-50"
                                                                onClick={() => handleExtensionRequest(item)}
                                                            >
                                                                Perpanjang
                                                            </Button>
                                                        )}
                                                    </div>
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

            {/* Detail Dialog */}
            <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
                <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Detail Peminjaman</DialogTitle>
                        <DialogDescription>
                            {selectedPeminjaman?.kode_peminjaman}
                        </DialogDescription>
                    </DialogHeader>

                    {selectedPeminjaman && (
                        <div className="space-y-6 py-4">
                            {/* Peminjam Info */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-3">
                                    <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Informasi Peminjam</h3>
                                    <div className="space-y-1">
                                        <div className="grid grid-cols-3 text-sm">
                                            <span className="text-muted-foreground">Nama:</span>
                                            <span className="col-span-2 font-medium">{selectedPeminjaman.user.name}</span>
                                        </div>
                                        <div className="grid grid-cols-3 text-sm">
                                            <span className="text-muted-foreground">Role:</span>
                                            <span className="col-span-2 font-medium capitalize">{selectedPeminjaman.user.role}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Waktu Peminjaman</h3>
                                    <div className="space-y-1">
                                        <div className="grid grid-cols-3 text-sm">
                                            <span className="text-muted-foreground">Pinjam:</span>
                                            <span className="col-span-2 font-medium">
                                                {format(new Date(selectedPeminjaman.tgl_pinjam), "dd MMMM yyyy")}
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-3 text-sm">
                                            <span className="text-muted-foreground">Kembali:</span>
                                            <span className="col-span-2 font-medium">
                                                {format(new Date(selectedPeminjaman.tgl_kembali), "dd MMMM yyyy")}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Informasi Barang</h3>
                                <div className="grid grid-cols-2 gap-4 text-sm bg-muted/30 p-4 rounded-lg">
                                    <div className="space-y-1">
                                        <span className="text-muted-foreground block text-xs">Nama Barang</span>
                                        <span className="font-semibold text-base">{selectedPeminjaman.sarpras.nama}</span>
                                    </div>
                                    <div className="space-y-1">
                                        <span className="text-muted-foreground block text-xs">Kode Barang</span>
                                        <span className="font-mono">{selectedPeminjaman.sarpras.kode}</span>
                                    </div>
                                    <div className="space-y-1">
                                        <span className="text-muted-foreground block text-xs">Jumlah Dipinjam</span>
                                        <span className="font-medium">{selectedPeminjaman.jumlah} Unit</span>
                                    </div>
                                    <div className="space-y-1">
                                        <span className="text-muted-foreground block text-xs">Stok Tersedia</span>
                                        <span className={`font-medium ${selectedPeminjaman.sarpras.jumlah_stok < selectedPeminjaman.jumlah ? 'text-red-600 font-bold' : 'text-green-600'}`}>
                                            {selectedPeminjaman.sarpras.jumlah_stok} Unit
                                        </span>
                                    </div>
                                    <div className="col-span-2 space-y-1 border-t pt-2 mt-1">
                                        <span className="text-muted-foreground block text-xs">Lokasi Barang</span>
                                        <span className="font-medium">
                                            {selectedPeminjaman.lokasiAsal?.nama ?? (selectedPeminjaman as any).lokasi_asal?.nama ?? '-'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Tujuan */}
                            {selectedPeminjaman.tujuan_peminjaman && (
                                <div className="space-y-3">
                                    <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Tujuan Peminjaman</h3>
                                    <div className="p-3 rounded-md bg-muted/50 text-sm italic">
                                        "{selectedPeminjaman.tujuan_peminjaman}"
                                    </div>
                                </div>
                            )}

                            {/* Status & Petugas */}
                            <div className="flex items-center justify-between border-t pt-4">
                                <div className="space-y-1">
                                    <span className="text-muted-foreground text-xs block">Status</span>
                                    <StatusBadge status={selectedPeminjaman.status} type="peminjaman" />
                                </div>
                                {selectedPeminjaman.petugas && (
                                    <div className="space-y-1 text-right">
                                        <span className="text-muted-foreground text-xs block">Diproses Oleh</span>
                                        <span className="text-sm font-medium">{selectedPeminjaman.petugas.name}</span>
                                    </div>
                                )}
                            </div>

                            {/* Alasan Ditolak */}
                            {selectedPeminjaman.alasan_ditolak && (
                                <div className="space-y-2">
                                    <h3 className="font-semibold text-red-600 text-sm uppercase tracking-wider">Alasan Penolakan</h3>
                                    <div className="bg-red-50 p-3 rounded border border-red-200 text-sm text-red-800">
                                        {selectedPeminjaman.alasan_ditolak}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    <DialogFooter className="gap-2 sm:gap-0">
                        {/* Actions for Waiting Status (Initial) */}
                        {selectedPeminjaman && selectedPeminjaman.status === 'pending' && !selectedPeminjaman.extension_requested && (auth.user.role === 'admin' || auth.user.role === 'petugas') && (
                            <div className="flex w-full gap-2 justify-end">
                                <Button
                                    variant="destructive"
                                    onClick={() => handleReject(selectedPeminjaman)}
                                    disabled={isSubmitting}
                                >
                                    <XCircle className="mr-2 h-4 w-4" />
                                    Tolak
                                </Button>
                                <Button
                                    className="bg-green-600 hover:bg-green-700"
                                    onClick={() => {
                                        if (selectedPeminjaman.sarpras.jumlah_stok < selectedPeminjaman.jumlah) {
                                            if (!confirm("Stok barang kurang dari permintaan. Tetap lanjutkan?")) return;
                                        }
                                        handleApprove(selectedPeminjaman);
                                    }}
                                    disabled={isSubmitting}
                                >
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Setujui
                                </Button>
                            </div>
                        )}

                        {/* Actions for Extension Request */}
                        {selectedPeminjaman && selectedPeminjaman.status === 'pending' && selectedPeminjaman.extension_requested && (auth.user.role === 'admin' || auth.user.role === 'petugas') && (
                            <div className="flex w-full gap-2 justify-end">
                                <Button
                                    variant="destructive"
                                    onClick={() => handleExtensionReject(selectedPeminjaman)}
                                    disabled={isSubmitting}
                                >
                                    <XCircle className="mr-2 h-4 w-4" />
                                    Tolak Perpanjangan
                                </Button>
                                <Button
                                    className="bg-blue-600 hover:bg-blue-700"
                                    onClick={() => handleExtensionApprove(selectedPeminjaman)}
                                    disabled={isSubmitting}
                                >
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Setujui Perpanjangan
                                </Button>
                            </div>
                        )}

                        {!((selectedPeminjaman?.status === 'pending') && (auth.user.role === 'admin' || auth.user.role === 'petugas')) && (
                            <Button variant="outline" onClick={() => setDetailOpen(false)}>
                                Tutup
                            </Button>
                        )}
                    </DialogFooter>
                </DialogContent>
            </Dialog>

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

            {/* Extension Request Dialog (User) */}
            <Dialog open={extensionDialogOpen} onOpenChange={setExtensionDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Ajukan Perpanjangan</DialogTitle>
                        <DialogDescription>
                            Pilih tanggal pengembalian baru untuk pengajuan perpanjangan.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label>Tanggal Kembali Baru</Label>
                            <Input
                                type="date"
                                value={extensionDate}
                                onChange={(e) => setExtensionDate(e.target.value)}
                                min={format(new Date(), 'yyyy-MM-dd')}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setExtensionDialogOpen(false)}>Batal</Button>
                        <Button onClick={submitExtensionRequest} disabled={isSubmitting || !extensionDate}>
                            {isSubmitting ? "Mengajukan..." : "Ajukan Perpanjangan"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Extension Approve Dialog (Admin/Petugas) */}
            <Dialog open={extensionApproveDialogOpen} onOpenChange={setExtensionApproveDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Setujui Perpanjangan</DialogTitle>
                        <DialogDescription>
                            Apakah Anda yakin ingin menyetujui perpanjangan ini? Tanggal kembali akan diperbarui.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setExtensionApproveDialogOpen(false)}>Batal</Button>
                        <Button onClick={confirmExtensionApprove} disabled={isSubmitting}>
                            {isSubmitting ? "Memproses..." : "Setujui Perpanjangan"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Extension Reject Dialog (Admin/Petugas) */}
            <Dialog open={extensionRejectDialogOpen} onOpenChange={setExtensionRejectDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Tolak Perpanjangan</DialogTitle>
                        <DialogDescription>
                            Silakan masukkan alasan penolakan perpanjangan.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label>Alasan Penolakan</Label>
                            <Textarea
                                value={extensionRejectionReason}
                                onChange={(e) => setExtensionRejectionReason(e.target.value)}
                                placeholder="Terlalu lama, barang dibutuhkan, dll."
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setExtensionRejectDialogOpen(false)}>Batal</Button>
                        <Button variant="destructive" onClick={confirmExtensionReject} disabled={isSubmitting || !extensionRejectionReason}>
                            {isSubmitting ? "Memproses..." : "Tolak Perpanjangan"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* QR Code Dialog */}
            <Dialog open={qrDialogOpen} onOpenChange={setQrDialogOpen}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>
                            {qrType === 'pickup' ? 'QR Code Pengambilan Barang' : 'QR Code Pengembalian Barang'}
                        </DialogTitle>
                        <DialogDescription>
                            {qrType === 'pickup'
                                ? 'Scan QR code ini untuk mengambil barang'
                                : 'Scan QR code ini untuk mengembalikan barang'
                            }
                        </DialogDescription>
                    </DialogHeader>

                    {selectedPeminjaman && (
                        <div className="space-y-4">
                            {/* Peminjaman Info */}
                            <div className="bg-muted p-3 rounded-md space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Kode:</span>
                                    <span className="font-mono font-semibold">{selectedPeminjaman.kode_peminjaman}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Peminjam:</span>
                                    <span className="font-medium">{selectedPeminjaman.user.name}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Barang:</span>
                                    <span className="font-medium">{selectedPeminjaman.sarpras.nama}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Jumlah:</span>
                                    <span className="font-medium">{selectedPeminjaman.jumlah}</span>
                                </div>
                            </div>

                            {/* QR Code Display */}
                            <div className="flex justify-center p-6 bg-white border-2 border-dashed rounded-lg">
                                {qrType === 'pickup' && selectedPeminjaman.pickup_qr_code ? (
                                    <QRCodeSVG value={selectedPeminjaman.pickup_qr_code.token} size={200} />
                                ) : qrType === 'return' && selectedPeminjaman.return_qr_code_data ? (
                                    <QRCodeSVG value={selectedPeminjaman.return_qr_code_data.token} size={200} />
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-8 text-muted-foreground gap-4">
                                        <div className="text-center">
                                            <QrCode className="h-12 w-12 mx-auto mb-2 opacity-50" />
                                            <p>QR Code tidak tersedia</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Instructions */}
                            <div className="text-sm text-center text-muted-foreground border-t pt-3">
                                {qrType === 'pickup' ? (
                                    <p>Petugas akan scan QR ini saat pengambilan barang</p>
                                ) : (
                                    <p>Petugas akan scan QR ini saat pengembalian barang</p>
                                )}
                            </div>
                        </div>
                    )}

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setQrDialogOpen(false)}>
                            Tutup
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog >
        </Layout >
    );
}
