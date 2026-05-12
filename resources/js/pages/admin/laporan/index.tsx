import { Head, router } from "@inertiajs/react";
import { useState } from "react";
import AppLayout from "@/layouts/app-layout";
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
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "@/components/status-badge";
import { Download, FileText, FileSpreadsheet } from "lucide-react";
import { format } from "date-fns";
import { type BreadcrumbItem } from "@/types";

interface Props {
    // These will be populated by the controller
    stats?: any;
    data?: any[];
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Laporan', href: '/admin/laporan/peminjaman' },
];

export default function LaporanIndex({ stats, data }: Props) {
    const [activeTab, setActiveTab] = useState("peminjaman");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [kategoriFilter, setKategoriFilter] = useState("all");

    const applyFilters = () => {
        router.visit(route(`laporan.${activeTab}`), {
            data: {
                start_date: startDate,
                end_date: endDate,
                status: statusFilter,
                kategori: kategoriFilter,
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Laporan" />

            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Laporan</h1>
                        <p className="text-muted-foreground mt-2">
                            Laporan dan analitik sistem peminjaman sarpras
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button asChild variant="outline">
                            <a
                                href={route("laporan.export-pdf", {
                                    type: activeTab,
                                    start_date: startDate,
                                    end_date: endDate,
                                    status: statusFilter,
                                    kategori: kategoriFilter,
                                })}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Download className="h-4 w-4 mr-2" />
                                Export PDF
                            </a>
                        </Button>
                        <Button asChild>
                            <a
                                href={route("laporan.export-excel", {
                                    type: activeTab,
                                    start_date: startDate,
                                    end_date: endDate,
                                    status: statusFilter,
                                    kategori: kategoriFilter,
                                })}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FileSpreadsheet className="h-4 w-4 mr-2" />
                                Export Excel
                            </a>
                        </Button>
                    </div>
                </div>

                {/* Filter Panel */}
                <Card>
                    <CardHeader>
                        <CardTitle>Filter Laporan</CardTitle>
                        <CardDescription>
                            Pilih kriteria untuk menghasilkan laporan
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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

                            {activeTab === "peminjaman" && (
                                <div>
                                    <Label>Status</Label>
                                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Semua Status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Semua</SelectItem>
                                            <SelectItem value="menunggu">Menunggu</SelectItem>
                                            <SelectItem value="disetujui">Disetujui</SelectItem>
                                            <SelectItem value="ditolak">Ditolak</SelectItem>
                                            <SelectItem value="dipinjam">Dipinjam</SelectItem>
                                            <SelectItem value="dikembalikan">Dikembalikan</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}

                            {activeTab === "pengembalian" && (
                                <div>
                                    <Label>Kondisi</Label>
                                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Semua Kondisi" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Semua</SelectItem>
                                            <SelectItem value="baik">Baik</SelectItem>
                                            <SelectItem value="rusak_ringan">Rusak Ringan</SelectItem>
                                            <SelectItem value="rusak_berat">Rusak Berat</SelectItem>
                                            <SelectItem value="hilang">Hilang</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}

                            {activeTab === "pengaduan" && (
                                <div>
                                    <Label>Status</Label>
                                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Semua Status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Semua</SelectItem>
                                            <SelectItem value="baru">Baru</SelectItem>
                                            <SelectItem value="diproses">Diproses</SelectItem>
                                            <SelectItem value="selesai">Selesai</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}

                            <div className="flex items-end">
                                <Button onClick={applyFilters} className="w-full">
                                    Terapkan Filter
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Tabs for different reports */}
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="grid w-full grid-cols-5">
                        <TabsTrigger value="peminjaman">Peminjaman</TabsTrigger>
                        <TabsTrigger value="pengembalian">Pengembalian</TabsTrigger>
                        <TabsTrigger value="kondisi-barang">Kondisi Barang</TabsTrigger>
                        <TabsTrigger value="pengaduan">Pengaduan</TabsTrigger>
                        <TabsTrigger value="asset-health">Asset Health</TabsTrigger>
                    </TabsList>

                    {/* Peminjaman Tab */}
                    <TabsContent value="peminjaman" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Laporan Peminjaman</CardTitle>
                                <CardDescription>
                                    Data peminjaman berdasarkan periode yang dipilih
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                {/* Stats Summary */}
                                <div className="grid grid-cols-5 gap-4 mb-6">
                                    <div className="bg-muted p-4 rounded-lg">
                                        <p className="text-sm text-muted-foreground">Total</p>
                                        <p className="text-2xl font-bold">0</p>
                                    </div>
                                    <div className="bg-yellow-50 p-4 rounded-lg">
                                        <p className="text-sm text-yellow-700">Menunggu</p>
                                        <p className="text-2xl font-bold text-yellow-700">0</p>
                                    </div>
                                    <div className="bg-blue-50 p-4 rounded-lg">
                                        <p className="text-sm text-blue-700">Disetujui</p>
                                        <p className="text-2xl font-bold text-blue-700">0</p>
                                    </div>
                                    <div className="bg-green-50 p-4 rounded-lg">
                                        <p className="text-sm text-green-700">Dipinjam</p>
                                        <p className="text-2xl font-bold text-green-700">0</p>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <p className="text-sm text-gray-700">Dikembalikan</p>
                                        <p className="text-2xl font-bold text-gray-700">0</p>
                                    </div>
                                </div>

                                {/* Placeholder message */}
                                <div className="text-center py-12 text-muted-foreground">
                                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>Pilih filter dan klik "Terapkan Filter" untuk melihat data</p>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Pengembalian Tab */}
                    <TabsContent value="pengembalian" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Laporan Pengembalian</CardTitle>
                                <CardDescription>
                                    Data pengembalian dan kondisi barang
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-5 gap-4 mb-6">
                                    <div className="bg-muted p-4 rounded-lg">
                                        <p className="text-sm text-muted-foreground">Total</p>
                                        <p className="text-2xl font-bold">0</p>
                                    </div>
                                    <div className="bg-green-50 p-4 rounded-lg">
                                        <p className="text-sm text-green-700">Baik</p>
                                        <p className="text-2xl font-bold text-green-700">0</p>
                                    </div>
                                    <div className="bg-yellow-50 p-4 rounded-lg">
                                        <p className="text-sm text-yellow-700">Rusak Ringan</p>
                                        <p className="text-2xl font-bold text-yellow-700">0</p>
                                    </div>
                                    <div className="bg-red-50 p-4 rounded-lg">
                                        <p className="text-sm text-red-700">Rusak Berat</p>
                                        <p className="text-2xl font-bold text-red-700">0</p>
                                    </div>
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <p className="text-sm text-gray-700">Hilang</p>
                                        <p className="text-2xl font-bold text-gray-700">0</p>
                                    </div>
                                </div>

                                <div className="text-center py-12 text-muted-foreground">
                                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>Pilih filter dan klik "Terapkan Filter" untuk melihat data</p>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Kondisi Barang Tab */}
                    <TabsContent value="kondisi-barang" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Laporan Kondisi Barang</CardTitle>
                                <CardDescription>
                                    Status kondisi master data sarpras
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-center py-12 text-muted-foreground">
                                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>Pilih filter dan klik "Terapkan Filter" untuk melihat data</p>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Pengaduan Tab */}
                    <TabsContent value="pengaduan" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Laporan Pengaduan</CardTitle>
                                <CardDescription>
                                    Data pengaduan dan penanganannya
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-4 gap-4 mb-6">
                                    <div className="bg-muted p-4 rounded-lg">
                                        <p className="text-sm text-muted-foreground">Total</p>
                                        <p className="text-2xl font-bold">0</p>
                                    </div>
                                    <div className="bg-yellow-50 p-4 rounded-lg">
                                        <p className="text-sm text-yellow-700">Baru</p>
                                        <p className="text-2xl font-bold text-yellow-700">0</p>
                                    </div>
                                    <div className="bg-blue-50 p-4 rounded-lg">
                                        <p className="text-sm text-blue-700">Diproses</p>
                                        <p className="text-2xl font-bold text-blue-700">0</p>
                                    </div>
                                    <div className="bg-green-50 p-4 rounded-lg">
                                        <p className="text-sm text-green-700">Selesai</p>
                                        <p className="text-2xl font-bold text-green-700">0</p>
                                    </div>
                                </div>

                                <div className="text-center py-12 text-muted-foreground">
                                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>Pilih filter dan klik "Terapkan Filter" untuk melihat data</p>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Asset Health Tab */}
                    <TabsContent value="asset-health" className="space-y-4">
                        <div className="grid grid-cols-4 gap-4">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm">Total Aset</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-3xl font-bold">0</p>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm">Kondisi Baik</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-3xl font-bold text-green-600">0%</p>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm">Rusak</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-3xl font-bold text-red-600">0%</p>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle className="text-sm">Hilang</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-3xl font-bold text-gray-600">0</p>
                                </CardContent>
                            </Card>
                        </div>

                        <Card>
                            <CardHeader>
                                <CardTitle>Top 10 Barang Sering Rusak</CardTitle>
                                <CardDescription>
                                    Barang yang paling sering dikembalikan dengan kondisi rusak
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-center py-12 text-muted-foreground">
                                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>Data akan muncul setelah ada pengembalian dengan kerusakan</p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Barang Perlu Maintenance</CardTitle>
                                <CardDescription>
                                    Daftar barang yang sedang rusak dan perlu diperbaiki
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-center py-12 text-muted-foreground">
                                    <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                                    <p>Belum ada barang yang perlu maintenance</p>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </AppLayout>
    );
}
