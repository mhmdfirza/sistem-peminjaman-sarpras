import { Head, router } from "@inertiajs/react";
import { useState } from "react";
import AdminLayout from "@/layouts/admin-layout";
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
import { Filter } from "lucide-react";
import { format } from "date-fns";

interface User {
    name: string;
    role: string;
}

interface ActivityLog {
    id: number;
    user: User;
    aksi: string;
    deskripsi: string;
    timestamp: string;
}

interface Props {
    logs: {
        data: ActivityLog[];
        current_page: number;
        last_page: number;
        total: number;
    };
    filters: {
        user_id?: string;
        aksi?: string;
        start_date?: string;
        end_date?: string;
        search?: string;
    };
}

export default function ActivityLogIndex({ logs, filters }: Props) {
    // Debug logging
    console.log('ActivityLogIndex component mounted');
    console.log('Received props:', { logs, filters });

    // Sanity check - ensure logs has required structure
    if (!logs || !logs.data) {
        console.error('Invalid logs structure:', logs);
        return (
            <AdminLayout>
                <Head title="Activity Log" />
                <div className="p-4 text-red-500">
                    ⚠️ Error: Invalid data structure from server
                </div>
            </AdminLayout>
        );
    }

    // Filters
    const [aksiFilter, setAksiFilter] = useState(filters?.aksi || "");
    const [searchQuery, setSearchQuery] = useState(filters?.search || "");
    const [startDate, setStartDate] = useState(filters?.start_date || "");
    const [endDate, setEndDate] = useState(filters?.end_date || "");
    const [showFilters, setShowFilters] = useState(false);

    const applyFilters = () => {
        router.get(
            route("activity-log.index"),
            {
                aksi: aksiFilter,
                search: searchQuery,
                start_date: startDate,
                end_date: endDate,
            },
            { preserveState: true }
        );
    };

    const resetFilters = () => {
        setAksiFilter("");
        setSearchQuery("");
        setStartDate("");
        setEndDate("");
        router.get(route("activity-log.index"));
    };

    return (
        <AdminLayout>
            <Head title="Activity Log" />

            <div className="flex h-full flex-1 flex-col gap-4 p-4 md:p-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Activity Log</h1>
                    <p className="text-muted-foreground mt-2">
                        Riwayat aktivitas sistem (Read-only)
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
                                <Label>Jenis Aktivitas</Label>
                                <Select value={aksiFilter} onValueChange={setAksiFilter}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Semua Aktivitas" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="">Semua Aktivitas</SelectItem>
                                        <SelectItem value="Login">Login</SelectItem>
                                        <SelectItem value="Logout">Logout</SelectItem>
                                        <SelectItem value="Peminjaman">Peminjaman</SelectItem>
                                        <SelectItem value="Pengembalian">Pengembalian</SelectItem>
                                        <SelectItem value="Pengaduan">Pengaduan</SelectItem>
                                        <SelectItem value="Sarpras">Sarpras</SelectItem>
                                        <SelectItem value="User">User</SelectItem>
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
                                    placeholder="Cari deskripsi atau user..."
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
                    {logs.data && logs.data.length > 0 ? (
                        <>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Waktu</TableHead>
                                        <TableHead>User</TableHead>
                                        <TableHead>Role</TableHead>
                                        <TableHead>Aktivitas</TableHead>
                                        <TableHead>Deskripsi</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {logs.data.map((log) => (
                                        <TableRow key={log.id}>
                                            <TableCell className="whitespace-nowrap">
                                                {format(new Date(log.timestamp), "dd/MM/yyyy HH:mm:ss")}
                                            </TableCell>
                                            <TableCell>{log.user.name}</TableCell>
                                            <TableCell>
                                                <span className="capitalize text-sm text-muted-foreground">
                                                    {log.user.role}
                                                </span>
                                            </TableCell>
                                            <TableCell>
                                                <span className="font-medium">{log.aksi}</span>
                                            </TableCell>
                                            <TableCell className="max-w-md truncate">
                                                {log.deskripsi}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>

                            {/* Pagination */}
                            {logs.last_page > 1 && (
                                <div className="border-t p-4 flex items-center justify-between">
                                    <div className="text-sm text-muted-foreground">
                                        Menampilkan {logs.data.length} dari {logs.total} data
                                    </div>
                                    <div className="flex gap-2">
                                        {Array.from({ length: logs.last_page }, (_, i) => i + 1).map(
                                            (page) => (
                                                <Button
                                                    key={page}
                                                    size="sm"
                                                    variant={page === logs.current_page ? "default" : "outline"}
                                                    onClick={() =>
                                                        router.get(route("activity-log.index", { page }))
                                                    }
                                                >
                                                    {page}
                                                </Button>
                                            )
                                        )}
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="p-8 text-center">
                            <p className="text-muted-foreground">Tidak ada data activity log</p>
                        </div>
                    )}
                </div>

                {/* Info Box */}
                <div className="bg-muted/50 border border-muted rounded-lg p-4 text-sm text-muted-foreground">
                    <p className="font-medium mb-1">ℹ️ Informasi</p>
                    <p>
                        Activity log bersifat read-only dan tidak dapat dihapus. Data ini
                        digunakan untuk audit trail sistem.
                    </p>
                </div>
            </div>
        </AdminLayout>
    );
}
