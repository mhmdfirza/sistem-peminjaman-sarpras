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
import { Eye, Plus, Filter, Image as ImageIcon } from "lucide-react";
import { format } from "date-fns";

interface User {
    name: string;
}

interface Sarpras {
    nama: string;
    kode: string;
}

interface Peminjaman {
    kode_peminjaman: string;
    user: User;
    sarpras: Sarpras;
}

interface Pengembalian {
    id: number;
    peminjaman: Peminjaman;
    tgl_pengembalian: string;
    kondisi_awal?: string;
    kondisi_alat: string;
    deskripsi_kerusakan?: string;
    foto_url?: string;
    petugas?: User;
}

interface Props {
    pengembalian: {
        data: Pengembalian[];
        current_page: number;
        last_page: number;
        total: number;
    };
    filters: {
        kondisi?: string;
        start_date?: string;
        end_date?: string;
        search?: string;
    };
}

export default function PengembalianIndex({ pengembalian, filters }: Props) {
    const [selectedItem, setSelectedItem] = useState<Pengembalian | null>(null);
    const [detailOpen, setDetailOpen] = useState(false);

    // Filters
    const [kondisiFilter, setKondisiFilter] = useState(filters.kondisi || "");
    const [searchQuery, setSearchQuery] = useState(filters.search || "");
    const [startDate, setStartDate] = useState(filters.start_date || "");
    const [endDate, setEndDate] = useState(filters.end_date || "");
    const [showFilters, setShowFilters] = useState(false);

    const applyFilters = () => {
        router.get(
            route("pengembalian.index"),
            {
                kondisi: kondisiFilter,
                search: searchQuery,
                start_date: startDate,
                end_date: endDate,
            },
            { preserveState: true }
        );
    };

    const resetFilters = () => {
        setKondisiFilter("");
        setSearchQuery("");
        setStartDate("");
        setEndDate("");
        router.get(route("pengembalian.index"));
    };

    const viewDetail = (item: Pengembalian) => {
        setSelectedItem(item);
        setDetailOpen(true);
    };

    return (
        <AdminLayout>
            <Head title="Riwayat Pengembalian" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4 md:p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            Riwayat Pengembalian
                        </h1>
                        <p className="text-muted-foreground mt-2">
                            Data pengembalian dan kondisi barang
                        </p>
                    </div>
                    <Button onClick={() => router.visit(route("pengembalian.create"))}>
                        <Plus className="h-4 w-4 mr-2" />
                        Proses Pengembalian
                    </Button>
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
                                <Label>Kondisi</Label>
                                <Select value={kondisiFilter} onValueChange={setKondisiFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Semua Kondisi" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="">Semua Kondisi</SelectItem>
                                        <SelectItem value="baik">Baik</SelectItem>
                                        <SelectItem value="rusak_ringan">Rusak Ringan</SelectItem>
                                        <SelectItem value="rusak_berat">Rusak Berat</SelectItem>
                                        <SelectItem value="hilang">Hilang</SelectItem>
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
                                    placeholder="Kode atau nama barang..."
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
                                <TableHead>Kode Peminjaman</TableHead>
                                <TableHead>Peminjam</TableHead>
                                <TableHead>Barang</TableHead>
                                <TableHead>Tgl Pengembalian</TableHead>
                                <TableHead>Kondisi Awal</TableHead>
                                <TableHead>Kondisi Kembali</TableHead>
                                <TableHead>Foto</TableHead>
                                <TableHead className="text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {pengembalian.data.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={8}
                                        className="text-center py-8 text-muted-foreground"
                                    >
                                        Tidak ada data pengembalian
                                    </TableCell>
                                </TableRow>
                            ) : (
                                pengembalian.data.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-mono text-sm">
                                            {item.peminjaman.kode_peminjaman}
                                        </TableCell>
                                        <TableCell>{item.peminjaman.user.name}</TableCell>
                                        <TableCell>{item.peminjaman.sarpras.nama}</TableCell>
                                        <TableCell>
                                            {format(new Date(item.tgl_pengembalian), "dd/MM/yyyy HH:mm")}
                                        </TableCell>
                                        <TableCell>
                                            {item.kondisi_awal ? (
                                                <StatusBadge status={item.kondisi_awal} type="kondisi" />
                                            ) : (
                                                "-"
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <StatusBadge status={item.kondisi_alat} type="kondisi" />
                                        </TableCell>
                                        <TableCell>
                                            {item.foto_url ? (
                                                <ImageIcon className="h-4 w-4 text-muted-foreground" />
                                            ) : (
                                                "-"
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex justify-end">
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() => viewDetail(item)}
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>

                    {/* Pagination */}
                    {pengembalian.last_page > 1 && (
                        <div className="border-t p-4 flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                                Menampilkan {pengembalian.data.length} dari {pengembalian.total}{" "}
                                data
                            </div>
                            <div className="flex gap-2">
                                {Array.from({ length: pengembalian.last_page }, (_, i) => i + 1).map(
                                    (page) => (
                                        <Button
                                            key={page}
                                            size="sm"
                                            variant={
                                                page === pengembalian.current_page ? "default" : "outline"
                                            }
                                            onClick={() =>
                                                router.get(route("pengembalian.index", { page }))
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
                        <SheetTitle>Detail Pengembalian</SheetTitle>
                        <SheetDescription>
                            {selectedItem?.peminjaman.kode_peminjaman}
                        </SheetDescription>
                    </SheetHeader>

                    {selectedItem && (
                        <div className="mt-6 space-y-6">
                            {/* Peminjaman Info */}
                            <div className="space-y-3">
                                <h3 className="font-semibold">Informasi Peminjaman</h3>
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div>
                                        <span className="text-muted-foreground">Peminjam:</span>
                                        <p className="font-medium">{selectedItem.peminjaman.user.name}</p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Barang:</span>
                                        <p className="font-medium">{selectedItem.peminjaman.sarpras.nama}</p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Kode Barang:</span>
                                        <p className="font-mono text-sm">
                                            {selectedItem.peminjaman.sarpras.kode}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Waktu */}
                            <div className="space-y-3">
                                <h3 className="font-semibold">Waktu Pengembalian</h3>
                                <p className="text-sm">
                                    {format(
                                        new Date(selectedItem.tgl_pengembalian),
                                        "dd MMMM yyyy, HH:mm"
                                    )}
                                </p>
                            </div>

                            {/* Kondisi Comparison */}
                            <div className="space-y-3">
                                <h3 className="font-semibold">Perbandingan Kondisi</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-muted p-3 rounded-lg">
                                        <span className="text-xs text-muted-foreground">
                                            Kondisi Awal
                                        </span>
                                        {selectedItem.kondisi_awal ? (
                                            <div className="mt-2">
                                                <StatusBadge
                                                    status={selectedItem.kondisi_awal}
                                                    type="kondisi"
                                                />
                                            </div>
                                        ) : (
                                            <p className="text-sm mt-2">-</p>
                                        )}
                                    </div>
                                    <div className="bg-muted p-3 rounded-lg">
                                        <span className="text-xs text-muted-foreground">
                                            Kondisi Kembali
                                        </span>
                                        <div className="mt-2">
                                            <StatusBadge
                                                status={selectedItem.kondisi_alat}
                                                type="kondisi"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Deskripsi Kerusakan */}
                            {selectedItem.deskripsi_kerusakan && (
                                <div className="space-y-3">
                                    <h3 className="font-semibold">Deskripsi Kerusakan</h3>
                                    <p className="text-sm bg-yellow-50 dark:bg-yellow-950 p-3 rounded border border-yellow-200 dark:border-yellow-800">
                                        {selectedItem.deskripsi_kerusakan}
                                    </p>
                                </div>
                            )}

                            {/* Foto */}
                            {selectedItem.foto_url && (
                                <div className="space-y-3">
                                    <h3 className="font-semibold">Foto Kondisi</h3>
                                    <img
                                        src={`/storage/${selectedItem.foto_url}`}
                                        alt="Foto kondisi"
                                        className="w-full rounded-lg border"
                                    />
                                </div>
                            )}

                            {/* Petugas */}
                            {selectedItem.petugas && (
                                <div className="space-y-3">
                                    <h3 className="font-semibold">Diproses Oleh</h3>
                                    <p className="text-sm">{selectedItem.petugas.name}</p>
                                </div>
                            )}
                        </div>
                    )}
                </SheetContent>
            </Sheet>
        </AdminLayout>
    );
}
