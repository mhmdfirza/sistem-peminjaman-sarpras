import { Head, usePage } from '@inertiajs/react';
import {
    AlertTriangle,
    ArrowDownToLine,
    BarChart3,
    Box,
    Calendar,
    Clock,
    Download,
    FileSpreadsheet,
    Filter,
    Package,
    Pause,
    Play,
    RefreshCw,
    Shield,
    TrendingUp,
    XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx';

import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { type BreadcrumbItem } from '@/types';
import {
    ConditionHistoryBarChart,
    DamageTrendLineChart,
    DeptAnalysisBarChart,
    LateTrendLineChart,
    LocationUtilBarChart,
    ReturnTimePieChart,
    TopBorrowedBarChart,
    UtilizationBarChart,
    UtilizationLineChart,
} from '@/components/dashboard/exec-dashboard-charts';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Executive Dashboard', href: '/admin/executive-dashboard' },
];

/* ─── Types ─────────────────────────────────────────────────────── */

interface FilterOptions {
    departemen: { id: number; nama_departemen: string }[];
    kategori: { id: number; nama_kategori: string }[];
    lokasi: { id: number; nama_lokasi: string }[];
}

interface KpiOverview {
    total_master: number;
    total_units: number;
    available: number;
    on_loan: number;
    rusak_ringan: number;
    rusak_berat: number;
    hilang: number;
    inactive: number;
    total_submissions: number;
    submissions_month: number;
    submissions_year: number;
}

interface UtilizationRate {
    current_rate: number;
    active_units: number;
    on_loan_now: number;
    monthly: { month: string; label: string; rate: number; units_loaned: number }[];
    per_category: { category: string; total_units: number; on_loan: number; rate: number }[];
}

interface TopBorrowed {
    top_units: { name: string; code: string; count: number }[];
    top_categories: { category: string; count: number }[];
}

interface DamageRisk {
    total: number;
    rusak_ringan: number;
    rusak_berat: number;
    hilang: number;
    pct_rusak_ringan: number;
    pct_rusak_berat: number;
    pct_hilang: number;
    total_damage_pct: number;
    monthly_trend: { month: string; label: string; count: number }[];
    alerts: { type: string; message: string }[];
}

interface ReturnAnalysis {
    total_returns: number;
    avg_duration: number;
    late_count: number;
    on_time_count: number;
    late_pct: number;
    pie: { name: string; value: number }[];
    late_trend: { month: string; label: string; total: number; late: number; on_time: number; late_pct: number }[];
}

interface DeptLocation {
    per_department: { name: string; count: number }[];
    per_location: { name: string; total_units: number; on_loan: number; loan_count: number; utilization: number }[];
}

interface ConditionHistory {
    total_changes: number;
    top_changing: { name: string; code: string; change_count: number }[];
    monthly_changes: { month: string; label: string; count: number }[];
}

interface DashboardData {
    kpiOverview: KpiOverview;
    utilizationRate: UtilizationRate;
    topBorrowed: TopBorrowed;
    damageRisk: DamageRisk;
    returnAnalysis: ReturnAnalysis;
    deptLocation: DeptLocation;
    conditionHistory: ConditionHistory;
}

interface PageProps {
    filterOptions: FilterOptions;
}

/* ─── Component ─────────────────────────────────────────────────── */

export default function ExecDashboard() {
    const { filterOptions } = usePage<{ filterOptions: FilterOptions }>().props;

    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Filters
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [departemenId, setDepartemenId] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [lokasiId, setLokasiId] = useState('');
    const [showFilters, setShowFilters] = useState(false);

    // Auto-scroll state
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isAutoScroll, setIsAutoScroll] = useState(true);

    // Auto-scroll effect
    useEffect(() => {
        let animationFrameId: number;
        let lastTimestamp = 0;
        const speed = 0.5; // pixels per frame

        const scroll = (timestamp: number) => {
            if (!lastTimestamp) lastTimestamp = timestamp;
            const elapsed = timestamp - lastTimestamp;

            if (scrollContainerRef.current && isAutoScroll) {
                const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;

                // If we hit the end, wait a bit then scroll back to start?
                // Simple loop: if at end, jump to start (or smooth scroll back)
                if (scrollLeft + clientWidth >= scrollWidth - 1) {
                    // Smooth scroll back to start
                    scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    scrollContainerRef.current.scrollLeft += speed;
                }
            }
            animationFrameId = requestAnimationFrame(scroll);
        };

        if (isAutoScroll) {
            animationFrameId = requestAnimationFrame(scroll);
        }
        return () => cancelAnimationFrame(animationFrameId);
    }, [isAutoScroll, data]); // Re-run when data loads/changes

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            const params: Record<string, string> = {};
            if (dateFrom) params.date_from = dateFrom;
            if (dateTo) params.date_to = dateTo;
            if (departemenId) params.departemen_id = departemenId;
            if (categoryId) params.category_id = categoryId;
            if (lokasiId) params.lokasi_id = lokasiId;

            const res = await axios.get('/admin/api/executive-dashboard/data', { params });
            setData(res.data);
            setError(null);
        } catch {
            setError('Gagal memuat data dashboard.');
        } finally {
            setLoading(false);
        }
    }, [dateFrom, dateTo, departemenId, categoryId, lokasiId]);

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 30000);
        return () => clearInterval(interval);
    }, [fetchData]);

    const resetFilters = () => {
        setDateFrom('');
        setDateTo('');
        setDepartemenId('');
        setCategoryId('');
        setLokasiId('');
    };

    // ── Export Excel ─────────────────────────────────────────────
    const handleExportExcel = () => {
        if (!data) return;
        const wb = XLSX.utils.book_new();

        // Sheet 1: KPI Overview
        const kpi = data.kpiOverview;
        const overviewRows = [
            ['Metrik', 'Nilai'],
            ['Total Master Barang', kpi.total_master],
            ['Total Unit Inventaris', kpi.total_units],
            ['Available', kpi.available],
            ['On Loan', kpi.on_loan],
            ['Rusak Ringan', kpi.rusak_ringan],
            ['Rusak Berat', kpi.rusak_berat],
            ['Hilang', kpi.hilang],
            ['Inactive', kpi.inactive],
            ['Total Pengajuan', kpi.total_submissions],
            ['Pengajuan Bulan Ini', kpi.submissions_month],
            ['Pengajuan Tahun Ini', kpi.submissions_year],
        ];
        XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(overviewRows), 'KPI Overview');

        // Sheet 2: Top Borrowed
        const topRows = [['#', 'Nama Barang', 'Kode', 'Frekuensi'],
        ...data.topBorrowed.top_units.map((u, i) => [i + 1, u.name, u.code, u.count])];
        XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(topRows), 'Top Borrowed');

        // Sheet 3: Damage
        const dmg = data.damageRisk;
        const dmgRows = [
            ['Metrik', 'Nilai', '%'],
            ['Rusak Ringan', dmg.rusak_ringan, dmg.pct_rusak_ringan],
            ['Rusak Berat', dmg.rusak_berat, dmg.pct_rusak_berat],
            ['Hilang', dmg.hilang, dmg.pct_hilang],
        ];
        XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(dmgRows), 'Damage Risk');

        // Sheet 4: Return Analysis
        const ret = data.returnAnalysis;
        const retRows = [
            ['Metrik', 'Nilai'],
            ['Total Pengembalian', ret.total_returns],
            ['Rata-rata Durasi (hari)', ret.avg_duration],
            ['Tepat Waktu', ret.on_time_count],
            ['Terlambat', ret.late_count],
            ['% Terlambat', ret.late_pct],
        ];
        XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(retRows), 'Return Analysis');

        XLSX.writeFile(wb, `executive-dashboard-${new Date().toISOString().slice(0, 10)}.xlsx`);
    };

    // ── Export PDF (html download) ───────────────────────────────
    const handleExportPdf = () => {
        const params = new URLSearchParams();
        if (dateFrom) params.set('date_from', dateFrom);
        if (dateTo) params.set('date_to', dateTo);
        if (departemenId) params.set('departemen_id', departemenId);
        if (categoryId) params.set('category_id', categoryId);
        if (lokasiId) params.set('lokasi_id', lokasiId);
        window.open(`/admin/api/executive-dashboard/export-pdf?${params.toString()}`, '_blank');
    };

    const hasActiveFilter = dateFrom || dateTo || departemenId || categoryId || lokasiId;

    /* ─── Render ────────────────────────────────────────────────── */

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Executive Dashboard" />
            <div className="flex flex-col h-[calc(100vh-65px)] overflow-hidden">
                <div className="p-4 pb-2 space-y-4 shrink-0 z-10 bg-white/80 backdrop-blur-sm border-b border-slate-100">

                    {/* ── Header ────────────────────────────────────── */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
                                <BarChart3 className="h-7 w-7 text-blue-600" />
                                Executive Dashboard
                            </h1>
                            <p className="mt-1 text-sm text-slate-500">
                                Ringkasan performa operasional & kondisi aset — Real-time Monitoring
                            </p>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${showFilters || hasActiveFilter ? 'border-blue-400 bg-blue-50 text-blue-700' : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'}`}
                            >
                                <Filter className="h-4 w-4" />
                                Filter
                                {hasActiveFilter && <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] text-white">!</span>}
                            </button>
                            <button
                                onClick={() => { fetchData(); }}
                                className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                            >
                                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                                Refresh
                            </button>
                            <button
                                onClick={() => setIsAutoScroll(!isAutoScroll)}
                                className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${isAutoScroll ? 'border-amber-300 bg-amber-50 text-amber-700' : 'border-slate-300 bg-white text-slate-700'}`}
                            >
                                {isAutoScroll ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                                {isAutoScroll ? 'Pause Scroll' : 'Auto Scroll'}
                            </button>
                            <button
                                onClick={handleExportExcel}
                                disabled={!data}
                                className="flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-100 disabled:opacity-50"
                            >
                                <FileSpreadsheet className="h-4 w-4" />
                                Excel
                            </button>
                            <button
                                onClick={handleExportPdf}
                                disabled={!data}
                                className="flex items-center gap-1.5 rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-100 disabled:opacity-50"
                            >
                                <Download className="h-4 w-4" />
                                PDF
                            </button>
                        </div>
                    </div>

                    {/* ── Global Filters ────────────────────────────── */}
                    {showFilters && (
                        <div className="rounded-xl border border-blue-200 bg-linear-to-r from-blue-50 to-indigo-50 p-4">
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600">Dari Tanggal</label>
                                    <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                                </div>
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600">Sampai Tanggal</label>
                                    <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
                                </div>
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600">Departemen</label>
                                    <select value={departemenId} onChange={(e) => setDepartemenId(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                                        <option value="">Semua</option>
                                        {filterOptions.departemen.map((d) => (
                                            <option key={d.id} value={d.id}>{d.nama_departemen}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600">Kategori</label>
                                    <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                                        <option value="">Semua</option>
                                        {filterOptions.kategori.map((k) => (
                                            <option key={k.id} value={k.id}>{k.nama_kategori}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="mb-1 block text-xs font-medium text-slate-600">Lokasi</label>
                                    <select value={lokasiId} onChange={(e) => setLokasiId(e.target.value)} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500">
                                        <option value="">Semua</option>
                                        {filterOptions.lokasi.map((l) => (
                                            <option key={l.id} value={l.id}>{l.nama_lokasi}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            {hasActiveFilter && (
                                <button onClick={resetFilters} className="mt-3 text-xs font-medium text-blue-600 hover:underline">
                                    ✕ Reset semua filter
                                </button>
                            )}
                        </div>
                    )}

                </div>

                {/* ── Scrollable Content Area ───────────────────── */}
                <div
                    ref={scrollContainerRef}
                    className="flex-1 flex flex-row gap-6 overflow-x-auto p-4 items-start scroll-smooth snap-x snap-mandatory"
                    onMouseEnter={() => setIsAutoScroll(false)}
                    onMouseLeave={() => setIsAutoScroll(true)}
                >
                    {/* ── Loading / Error ───────────────────────────── */}
                    {loading && !data ? (
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="h-28 animate-pulse rounded-xl bg-slate-100" />
                            ))}
                        </div>
                    ) : error ? (
                        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-600">{error}</div>
                    ) : data && (
                        <>
                            {/* ════ SECTION 1: KPI OVERVIEW ════════════════ */}
                            <div className="min-w-[85vw] md:min-w-[600px] shrink-0 space-y-4 snap-center">
                                <h2 className="mb-3 text-lg font-semibold text-slate-800 flex items-center gap-2">
                                    <Package className="h-5 w-5 text-blue-500" /> 1. KPI Overview
                                </h2>
                                {/* Row 1: Asset counts */}
                                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-3">
                                    <KpiCard label="Total Master Barang" value={data.kpiOverview.total_master} icon={<Box className="h-4 w-4 text-blue-500" />} />
                                    <KpiCard label="Total Unit Inventaris" value={data.kpiOverview.total_units} icon={<Package className="h-4 w-4 text-indigo-500" />} />
                                    <KpiCard label="Total Pengajuan" value={data.kpiOverview.total_submissions} icon={<Calendar className="h-4 w-4 text-slate-500" />} sub={`Bulan ini: ${data.kpiOverview.submissions_month} · Tahun ini: ${data.kpiOverview.submissions_year}`} />
                                    <KpiCard label="Pengajuan Bulan Ini" value={data.kpiOverview.submissions_month} icon={<TrendingUp className="h-4 w-4 text-emerald-500" />} />
                                </div>
                                {/* Row 2: Unit status */}
                                <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
                                    <StatusCard label="Available" value={data.kpiOverview.available} color="emerald" />
                                    <StatusCard label="On Loan" value={data.kpiOverview.on_loan} color="blue" />
                                    <StatusCard label="Rusak Ringan" value={data.kpiOverview.rusak_ringan} color="amber" />
                                    <StatusCard label="Rusak Berat" value={data.kpiOverview.rusak_berat} color="red" />
                                    <StatusCard label="Hilang" value={data.kpiOverview.hilang} color="rose" />
                                    <StatusCard label="Inactive" value={data.kpiOverview.inactive} color="slate" />
                                </div>
                            </div>

                            {/* ════ SECTION 2: UTILIZATION RATE ════════════ */}
                            <div className="min-w-[85vw] md:min-w-[600px] shrink-0 space-y-4 snap-center">
                                <h2 className="mb-3 text-lg font-semibold text-slate-800 flex items-center gap-2">
                                    <TrendingUp className="h-5 w-5 text-emerald-500" /> 2. Utilisasi Aset
                                    <span className="ml-2 rounded-full bg-blue-100 px-3 py-0.5 text-sm font-bold text-blue-700">
                                        {data.utilizationRate.current_rate}%
                                    </span>
                                </h2>
                                <div className="grid gap-4 lg:grid-cols-2">
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-sm">Tren Utilisasi per Bulan (12 Bulan)</CardTitle>
                                            <CardDescription>Persentase unit yang dipinjam terhadap total unit aktif</CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <UtilizationLineChart data={data.utilizationRate.monthly} />
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-sm">Utilisasi per Kategori Barang</CardTitle>
                                            <CardDescription>Tingkat pemakaian berdasarkan kategori sarpras</CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <UtilizationBarChart data={data.utilizationRate.per_category} />
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>

                            {/* ════ SECTION 3: TOP BORROWED ════════════════ */}
                            <div className="min-w-[85vw] md:min-w-[600px] shrink-0 space-y-4 snap-center">
                                <h2 className="mb-3 text-lg font-semibold text-slate-800 flex items-center gap-2">
                                    <BarChart3 className="h-5 w-5 text-purple-500" /> 3. Barang Paling Sering Dipinjam
                                </h2>
                                <div className="grid gap-4 lg:grid-cols-2">
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-sm">Top 10 Unit Paling Sering Dipinjam</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            {data.topBorrowed.top_units.length > 0 ? (
                                                <TopBorrowedBarChart data={data.topBorrowed.top_units} />
                                            ) : (
                                                <EmptyState />
                                            )}
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-sm">Top 5 Kategori Paling Aktif</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            {data.topBorrowed.top_categories.length > 0 ? (
                                                <div className="space-y-3">
                                                    {data.topBorrowed.top_categories.map((cat, i) => (
                                                        <div key={i} className="flex items-center gap-3">
                                                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-100 text-xs font-bold text-purple-700">{i + 1}</span>
                                                            <div className="flex-1">
                                                                <div className="flex items-center justify-between">
                                                                    <span className="text-sm font-medium">{cat.category}</span>
                                                                    <span className="text-sm font-bold text-purple-600">{cat.count}×</span>
                                                                </div>
                                                                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                                                                    <div
                                                                        className="h-full rounded-full bg-linear-to-r from-purple-400 to-indigo-500 transition-all"
                                                                        style={{ width: `${data.topBorrowed.top_categories[0]?.count ? (cat.count / data.topBorrowed.top_categories[0].count) * 100 : 0}%` }}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <EmptyState />
                                            )}
                                        </CardContent>
                                    </Card>
                                </div>
                                {/* Ranking Table */}
                                {data.topBorrowed.top_units.length > 0 && (
                                    <Card className="mt-4">
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-sm">Tabel Ranking Peminjaman</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="overflow-x-auto">
                                                <table className="w-full text-sm">
                                                    <thead>
                                                        <tr className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
                                                            <th className="py-2 pr-4">#</th>
                                                            <th className="py-2 pr-4">Nama Barang</th>
                                                            <th className="py-2 pr-4">Kode</th>
                                                            <th className="py-2 text-right">Frekuensi</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {data.topBorrowed.top_units.map((item, i) => (
                                                            <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                                                                <td className="py-2 pr-4 font-medium text-slate-400">{i + 1}</td>
                                                                <td className="py-2 pr-4 font-medium">{item.name}</td>
                                                                <td className="py-2 pr-4 text-slate-500">{item.code}</td>
                                                                <td className="py-2 text-right font-bold text-blue-600">{item.count}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </CardContent>
                                    </Card>
                                )}
                            </div>

                            {/* ════ SECTION 4: DAMAGE & RISK ═══════════════ */}
                            <div className="min-w-[85vw] md:min-w-[600px] shrink-0 space-y-4 snap-center">
                                <h2 className="mb-3 text-lg font-semibold text-slate-800 flex items-center gap-2">
                                    <AlertTriangle className="h-5 w-5 text-red-500" /> 4. Monitoring Kerusakan & Risiko
                                </h2>
                                {/* Alerts */}
                                {data.damageRisk.alerts.length > 0 && (
                                    <div className="mb-3 space-y-2">
                                        {data.damageRisk.alerts.map((alert, i) => (
                                            <div key={i} className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium ${alert.type === 'danger'
                                                ? 'border-red-200 bg-red-50 text-red-700'
                                                : 'border-amber-200 bg-amber-50 text-amber-700'
                                                }`}>
                                                <Shield className="h-4 w-4 shrink-0" />
                                                <span>🚨 {alert.message}</span>
                                                <span className="ml-auto rounded-full bg-white/60 px-2 py-0.5 text-xs font-bold">
                                                    Perlu perhatian manajemen
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <div className="grid gap-4 lg:grid-cols-2">
                                    {/* Stats + Progress Bars */}
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-sm">Persentase Kerusakan</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <ProgressStat label="Rusak Ringan" value={data.damageRisk.rusak_ringan} pct={data.damageRisk.pct_rusak_ringan} color="amber" />
                                            <ProgressStat label="Rusak Berat" value={data.damageRisk.rusak_berat} pct={data.damageRisk.pct_rusak_berat} color="red" />
                                            <ProgressStat label="Hilang" value={data.damageRisk.hilang} pct={data.damageRisk.pct_hilang} color="rose" />
                                            <div className="mt-2 rounded-lg bg-slate-50 p-3 text-center">
                                                <span className="text-xs text-slate-500">Total Kerusakan</span>
                                                <div className="text-2xl font-bold text-slate-900">{data.damageRisk.total_damage_pct}%</div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                    {/* Monthly Trend */}
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-sm">Tren Kerusakan per Bulan</CardTitle>
                                            <CardDescription>Data dari histori perubahan kondisi aset</CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <DamageTrendLineChart data={data.damageRisk.monthly_trend} />
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>

                            {/* ════ SECTION 5: RETURN TIME ANALYSIS ═════════ */}
                            <div className="min-w-[85vw] md:min-w-[600px] shrink-0 space-y-4 snap-center">
                                <h2 className="mb-3 text-lg font-semibold text-slate-800 flex items-center gap-2">
                                    <Clock className="h-5 w-5 text-cyan-500" /> 5. Analisis Waktu Pengembalian
                                </h2>
                                {/* Summary */}
                                <div className="mb-4 grid gap-3 sm:grid-cols-3">
                                    <KpiCard label="Rata-rata Durasi" value={`${data.returnAnalysis.avg_duration} hari`} icon={<Clock className="h-4 w-4 text-cyan-500" />} />
                                    <KpiCard label="Total Terlambat" value={data.returnAnalysis.late_count} icon={<XCircle className="h-4 w-4 text-red-500" />} sub={`${data.returnAnalysis.late_pct}% dari ${data.returnAnalysis.total_returns} pengembalian`} />
                                    <KpiCard label="Tepat Waktu" value={data.returnAnalysis.on_time_count} icon={<Shield className="h-4 w-4 text-emerald-500" />} />
                                </div>
                                <div className="grid gap-4 lg:grid-cols-2">
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-sm">Tepat Waktu vs Terlambat</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <ReturnTimePieChart data={data.returnAnalysis.pie} />
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-sm">Tren Keterlambatan per Bulan</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <LateTrendLineChart data={data.returnAnalysis.late_trend} />
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>

                            {/* ════ SECTION 6: DEPT / LOCATION ═════════════ */}
                            <div className="min-w-[85vw] md:min-w-[600px] shrink-0 space-y-4 snap-center">
                                <h2 className="mb-3 text-lg font-semibold text-slate-800 flex items-center gap-2">
                                    <BarChart3 className="h-5 w-5 text-indigo-500" /> 6. Analisis Per Departemen / Lokasi
                                </h2>
                                <div className="grid gap-4 lg:grid-cols-2">
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-sm">Jumlah Peminjaman per Departemen</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            {data.deptLocation.per_department.length > 0 ? (
                                                <DeptAnalysisBarChart data={data.deptLocation.per_department} />
                                            ) : (<EmptyState />)}
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-sm">Utilisasi Aset per Lokasi</CardTitle>
                                            <CardDescription>Persentase unit yang sedang dipinjam di tiap lokasi</CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            {data.deptLocation.per_location.length > 0 ? (
                                                <LocationUtilBarChart data={data.deptLocation.per_location} />
                                            ) : (<EmptyState />)}
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>

                            {/* ════ SECTION 7: CONDITION HISTORY ═══════════ */}
                            <div className="min-w-[85vw] md:min-w-[600px] shrink-0 space-y-4 snap-center">
                                <h2 className="mb-3 text-lg font-semibold text-slate-800 flex items-center gap-2">
                                    <ArrowDownToLine className="h-5 w-5 text-violet-500" /> 7. Histori Kondisi Aset
                                </h2>
                                <div className="mb-3">
                                    <KpiCard label="Total Perubahan Kondisi (Tahun Berjalan)" value={data.conditionHistory.total_changes} icon={<ArrowDownToLine className="h-4 w-4 text-violet-500" />} />
                                </div>
                                <div className="grid gap-4 lg:grid-cols-2">
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-sm">Grafik Perubahan Kondisi</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <ConditionHistoryBarChart data={data.conditionHistory.monthly_changes} />
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardHeader className="pb-2">
                                            <CardTitle className="text-sm">Barang dengan Kondisi Paling Sering Berubah</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            {data.conditionHistory.top_changing.length > 0 ? (
                                                <div className="space-y-2">
                                                    {data.conditionHistory.top_changing.map((item, i) => (
                                                        <div key={i} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
                                                            <div className="flex items-center gap-2">
                                                                <span className="flex h-6 w-6 items-center justify-center rounded bg-violet-100 text-xs font-bold text-violet-600">{i + 1}</span>
                                                                <div>
                                                                    <span className="text-sm font-medium">{item.name}</span>
                                                                    <span className="ml-2 text-xs text-slate-400">{item.code}</span>
                                                                </div>
                                                            </div>
                                                            <span className="rounded-full bg-violet-100 px-2 py-0.5 text-xs font-bold text-violet-600">{item.change_count}× berubah</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (<EmptyState />)}
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>

                            {/* ── Footer ────────────────────────────────── */}
                            <div className="min-w-[300px] shrink-0 self-center flex items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-4 text-center text-xs text-slate-400 snap-center">
                                Data dashboard real-time · Refresh otomatis setiap 30 detik · Terakhir dimuat: {new Date().toLocaleString('id-ID')}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}

/* ═══ Sub-components ═══════════════════════════════════════════════ */

function KpiCard({ label, value, icon, sub }: { label: string; value: string | number; icon: React.ReactNode; sub?: string }) {
    return (
        <Card>
            <CardContent className="flex items-start gap-3 p-4">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                    {icon}
                </div>
                <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-slate-500 truncate">{label}</p>
                    <p className="text-2xl font-bold text-slate-900">{value}</p>
                    {sub && <p className="mt-0.5 text-xs text-slate-400 truncate">{sub}</p>}
                </div>
            </CardContent>
        </Card>
    );
}

const STATUS_COLORS: Record<string, string> = {
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    blue: 'border-blue-200 bg-blue-50 text-blue-700',
    amber: 'border-amber-200 bg-amber-50 text-amber-700',
    red: 'border-red-200 bg-red-50 text-red-700',
    rose: 'border-rose-200 bg-rose-50 text-rose-700',
    slate: 'border-slate-200 bg-slate-50 text-slate-600',
};

function StatusCard({ label, value, color }: { label: string; value: number; color: string }) {
    return (
        <div className={`rounded-xl border p-3 text-center ${STATUS_COLORS[color] || STATUS_COLORS.slate}`}>
            <div className="text-2xl font-bold">{value}</div>
            <div className="text-xs font-medium opacity-80">{label}</div>
        </div>
    );
}

function ProgressStat({ label, value, pct, color }: { label: string; value: number; pct: number; color: string }) {
    const bgColors: Record<string, string> = {
        amber: 'bg-amber-400',
        red: 'bg-red-500',
        rose: 'bg-rose-500',
    };
    return (
        <div>
            <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">{label}</span>
                <span className="font-bold">{value} unit ({pct}%)</span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div className={`h-full rounded-full transition-all ${bgColors[color] || 'bg-slate-400'}`} style={{ width: `${Math.min(pct, 100)}%` }} />
            </div>
        </div>
    );
}

function EmptyState() {
    return (
        <div className="flex flex-col items-center justify-center py-8 text-slate-400">
            <Package className="h-8 w-8 mb-2 opacity-40" />
            <span className="text-sm">Belum ada data</span>
        </div>
    );
}
