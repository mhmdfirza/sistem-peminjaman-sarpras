<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Departemen;
use App\Models\Lokasi;
use App\Models\Peminjaman;
use App\Models\Pengembalian;
use App\Models\Sarpras;
use App\Models\SarprasConditionHistory;
use App\Models\SarprasUnit;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class ExecDashboardController extends Controller
{
    /**
     * Render the Executive Dashboard page via Inertia.
     */
    public function index()
    {
        return Inertia::render('admin/executive-dashboard/index', [
            'filterOptions' => [
                'departemen' => Departemen::select('id', 'nama_departemen')->orderBy('nama_departemen')->get(),
                'kategori' => Category::select('id', 'nama_kategori')->orderBy('nama_kategori')->get(),
                'lokasi' => Lokasi::select('id', 'nama_lokasi')->orderBy('nama_lokasi')->get(),
            ],
        ]);
    }

    /**
     * Return all KPI data as JSON. Accepts optional filters.
     */
    public function getData(Request $request)
    {
        $dateFrom = $request->input('date_from');
        $dateTo = $request->input('date_to');
        $departemenId = $request->input('departemen_id');
        $categoryId = $request->input('category_id');
        $lokasiId = $request->input('lokasi_id');

        // Create a unique cache key based on filters
        $cacheKey = 'exec_dashboard_' . md5(json_encode($request->all()));

        // Cache for 10 minutes
        $data = \Illuminate\Support\Facades\Cache::remember($cacheKey, 600, function () use ($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId) {
            return [
                'kpiOverview' => $this->kpiOverview($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId),
                'utilizationRate' => $this->utilizationRate($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId),
                'topBorrowed' => $this->topBorrowed($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId),
                'damageRisk' => $this->damageRisk($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId),
                'returnAnalysis' => $this->returnAnalysis($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId),
                'deptLocation' => $this->deptLocationAnalysis($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId),
                'conditionHistory' => $this->conditionHistoryStats($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId),
            ];
        });

        return response()->json($data);
    }

    // ───────────────────────────── helpers ─────────────────────────────

    /**
     * Apply common location / category / department scopes to a SarprasUnit query.
     */
    private function applyUnitFilters($query, $departemenId, $categoryId, $lokasiId)
    {
        if ($lokasiId) {
            $query->where('sarpras_units.lokasi_id', $lokasiId);
        }
        if ($categoryId) {
            $query->whereHas('sarpras', fn($q) => $q->where('category_id', $categoryId));
        }
        if ($departemenId) {
            $query->whereHas('lokasi', fn($q) => $q->where('departemen_id', $departemenId));
        }
        return $query;
    }

    /**
     * Apply common filters to a Peminjaman query.
     */
    private function applyLoanFilters($query, $dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId)
    {
        if ($dateFrom) {
            $query->whereDate('peminjaman.tgl_pinjam', '>=', $dateFrom);
        }
        if ($dateTo) {
            $query->whereDate('peminjaman.tgl_pinjam', '<=', $dateTo);
        }
        if ($categoryId) {
            $query->whereHas('sarpras', fn($q) => $q->where('category_id', $categoryId));
        }
        if ($lokasiId) {
            $query->where('peminjaman.lokasi_asal_id', $lokasiId);
        }
        if ($departemenId) {
            $query->whereHas('lokasiAsal', fn($q) => $q->where('departemen_id', $departemenId));
        }
        return $query;
    }

    // ─── Section 1: KPI Overview ──────────────────────────────────────

    private function kpiOverview($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId)
    {
        // Master item count
        $masterQuery = Sarpras::query();
        if ($categoryId)
            $masterQuery->where('category_id', $categoryId);
        $totalMaster = $masterQuery->count();

        // Unit counts (with filters)
        $unitBase = SarprasUnit::query();
        $this->applyUnitFilters($unitBase, $departemenId, $categoryId, $lokasiId);

        // Aggregate unit statuses in one query
        $unitStats = (clone $unitBase)
            ->selectRaw("
                COUNT(*) as total,
                SUM(CASE WHEN status = 'available' THEN 1 ELSE 0 END) as available,
                SUM(CASE WHEN status = 'on_loan' THEN 1 ELSE 0 END) as on_loan,
                SUM(CASE WHEN kondisi = 'rusak_ringan' THEN 1 ELSE 0 END) as rusak_ringan,
                SUM(CASE WHEN kondisi = 'rusak_berat' THEN 1 ELSE 0 END) as rusak_berat,
                SUM(CASE WHEN status = 'lost' THEN 1 ELSE 0 END) as hilang,
                SUM(CASE WHEN status = 'inactive' THEN 1 ELSE 0 END) as inactive
            ")
            ->first();

        // Submission counts
        $loanBase = Peminjaman::query();
        $this->applyLoanFilters($loanBase, null, null, $departemenId, $categoryId, $lokasiId);

        $totalSubmissions = (clone $loanBase)->count();
        $thisMonth = (clone $loanBase)
            ->whereYear('created_at', now()->year)
            ->whereMonth('created_at', now()->month)
            ->count();
        $thisYear = (clone $loanBase)
            ->whereYear('created_at', now()->year)
            ->count();

        return [
            'total_master' => $totalMaster,
            'total_units' => $unitStats->total ?? 0,
            'available' => $unitStats->available ?? 0,
            'on_loan' => $unitStats->on_loan ?? 0,
            'rusak_ringan' => $unitStats->rusak_ringan ?? 0,
            'rusak_berat' => $unitStats->rusak_berat ?? 0,
            'hilang' => $unitStats->hilang ?? 0,
            'inactive' => $unitStats->inactive ?? 0,
            'total_submissions' => $totalSubmissions,
            'submissions_month' => $thisMonth,
            'submissions_year' => $thisYear,
        ];
    }

    // ─── Section 2: Utilization Rate ──────────────────────────────────

    private function utilizationRate($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId)
    {
        $activeUnits = SarprasUnit::whereNotIn('status', ['inactive', 'disposed'])->count();
        $onLoanNow = SarprasUnit::where('status', 'on_loan')->count();
        $currentRate = $activeUnits > 0 ? round(($onLoanNow / $activeUnits) * 100, 1) : 0;

        // Monthly utilization (last 12 months) via Aggregation
        // We aggregate by Month(tgl_pinjam)
        $startWindow = now()->subMonths(11)->startOfMonth();
        $endWindow = now()->endOfMonth();

        $loanCounts = Peminjaman::selectRaw("
                strftime('%Y-%m', tgl_pinjam) as month_key,
                SUM(jumlah) as total_loaned
            ")
            ->whereBetween('tgl_pinjam', [$startWindow, $endWindow])
            ->whereIn('status', [
                Peminjaman::STATUS_ON_LOAN,
                Peminjaman::STATUS_RETURNED,
                Peminjaman::STATUS_LATE,
                Peminjaman::STATUS_PARTIAL_RETURN
            ])
            ->when($categoryId, fn($q) => $q->whereHas('sarpras', fn($sq) => $sq->where('category_id', $categoryId)))
            ->when($lokasiId, fn($q) => $q->where('lokasi_asal_id', $lokasiId))
            ->when($departemenId, fn($q) => $q->whereHas('lokasiAsal', fn($lq) => $lq->where('departemen_id', $departemenId)))
            ->groupBy('month_key')
            ->pluck('total_loaned', 'month_key');

        $monthly = [];
        for ($i = 11; $i >= 0; $i--) {
            $month = now()->subMonths($i);
            $key = $month->format('Y-m');
            $unitsLoaned = $loanCounts[$key] ?? 0;

            $monthly[] = [
                'month' => $key,
                'label' => $month->translatedFormat('M Y'),
                'rate' => $activeUnits > 0 ? round(($unitsLoaned / $activeUnits) * 100, 1) : 0,
                'units_loaned' => (int) $unitsLoaned,
            ];
        }

        // Per-category utilization via Aggregation
        $categoriesStats = Category::select('categories.id', 'categories.nama_kategori')
            ->leftJoin('sarpras', 'categories.id', '=', 'sarpras.category_id')
            ->leftJoin('sarpras_units', 'sarpras.id', '=', 'sarpras_units.sarpras_id')
            ->selectRaw("
                categories.nama_kategori,
                COUNT(sarpras_units.id) as total_units,
                SUM(CASE WHEN sarpras_units.status = 'on_loan' THEN 1 ELSE 0 END) as on_loan
            ")
            ->where('sarpras_units.status', '!=', 'inactive')
            ->groupBy('categories.id', 'categories.nama_kategori')
            ->having('total_units', '>', 0)
            ->get()
            ->map(function ($row) {
                return [
                    'category' => $row->nama_kategori,
                    'total_units' => $row->total_units,
                    'on_loan' => $row->on_loan,
                    'rate' => $row->total_units > 0 ? round(($row->on_loan / $row->total_units) * 100, 1) : 0,
                ];
            });

        return [
            'current_rate' => $currentRate,
            'active_units' => $activeUnits,
            'on_loan_now' => $onLoanNow,
            'monthly' => $monthly,
            'per_category' => $categoriesStats->values(),
        ];
    }

    // ─── Section 3: Top Borrowed ──────────────────────────────────────

    private function topBorrowed($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId)
    {
        // Top 10 units (by sarpras master)
        $topUnits = Peminjaman::select('sarpras_id', DB::raw('count(*) as loan_count'))
            ->with(['sarpras:id,nama,kode'])
            ->when($dateFrom, fn($q) => $q->whereDate('tgl_pinjam', '>=', $dateFrom))
            ->when($dateTo, fn($q) => $q->whereDate('tgl_pinjam', '<=', $dateTo))
            ->when($lokasiId, fn($q) => $q->where('lokasi_asal_id', $lokasiId))
            ->when($departemenId, fn($q) => $q->whereHas('lokasiAsal', fn($lq) => $lq->where('departemen_id', $departemenId)))
            ->when($categoryId, fn($q) => $q->whereHas('sarpras', fn($sq) => $sq->where('category_id', $categoryId)))
            ->groupBy('sarpras_id')
            ->orderByDesc('loan_count')
            ->limit(10)
            ->get()
            ->map(fn($item) => [
                'name' => $item->sarpras->nama ?? 'Unknown',
                'code' => $item->sarpras->kode ?? '-',
                'count' => $item->loan_count,
            ]);

        // Top 5 categories
        $topCategories = Category::select('categories.nama_kategori')
            ->join('sarpras', 'categories.id', '=', 'sarpras.category_id')
            ->join('peminjaman', 'sarpras.id', '=', 'peminjaman.sarpras_id')
            ->selectRaw('COUNT(peminjaman.id) as count')
            ->when($dateFrom, fn($q) => $q->whereDate('peminjaman.tgl_pinjam', '>=', $dateFrom))
            ->when($dateTo, fn($q) => $q->whereDate('peminjaman.tgl_pinjam', '<=', $dateTo))
            ->when($lokasiId, fn($q) => $q->where('peminjaman.lokasi_asal_id', $lokasiId))
            ->when($departemenId, fn($q) => $q->whereHas('peminjaman.lokasiAsal', fn($dq) => $dq->where('departemen_id', $departemenId)))
            ->groupBy('categories.id', 'categories.nama_kategori') // Group by ID safely
            ->orderByDesc('count')
            ->limit(5)
            ->get();

        return [
            'top_units' => $topUnits,
            'top_categories' => $topCategories,
        ];
    }

    // ─── Section 4: Damage & Risk ─────────────────────────────────────

    private function damageRisk($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId)
    {
        $unitBase = SarprasUnit::query();
        $this->applyUnitFilters($unitBase, $departemenId, $categoryId, $lokasiId);

        $stats = (clone $unitBase)
            ->selectRaw("
                COUNT(*) as total,
                SUM(CASE WHEN kondisi = 'rusak_ringan' THEN 1 ELSE 0 END) as rusak_ringan,
                SUM(CASE WHEN kondisi = 'rusak_berat' THEN 1 ELSE 0 END) as rusak_berat,
                SUM(CASE WHEN status = 'lost' THEN 1 ELSE 0 END) as hilang
            ")
            ->first();

        $total = $stats->total ?? 0;
        $rusakRingan = $stats->rusak_ringan ?? 0;
        $rusakBerat = $stats->rusak_berat ?? 0;
        $hilang = $stats->hilang ?? 0;

        $pctRusakRingan = $total > 0 ? round(($rusakRingan / $total) * 100, 1) : 0;
        $pctRusakBerat = $total > 0 ? round(($rusakBerat / $total) * 100, 1) : 0;
        $pctHilang = $total > 0 ? round(($hilang / $total) * 100, 1) : 0;
        $totalDamagePercent = $total > 0 ? round((($rusakRingan + $rusakBerat) / $total) * 100, 1) : 0;

        // Monthly damage trend (last 12 months) via Aggregation
        $startWindow = now()->subMonths(11)->startOfMonth();
        $endWindow = now()->endOfMonth();

        $trendData = SarprasConditionHistory::selectRaw("
                strftime('%Y-%m', created_at) as month_key,
                COUNT(*) as count
            ")
            ->whereBetween('created_at', [$startWindow, $endWindow])
            ->whereIn('kondisi_setelahnya', ['rusak_ringan', 'rusak_berat', 'hilang'])
            ->when($categoryId, fn($q) => $q->whereHas('sarpras', fn($sq) => $sq->where('category_id', $categoryId)))
            ->groupBy('month_key')
            ->pluck('count', 'month_key');

        $monthlyTrend = [];
        for ($i = 11; $i >= 0; $i--) {
            $month = now()->subMonths($i);
            $key = $month->format('Y-m');
            $monthlyTrend[] = [
                'month' => $key,
                'label' => $month->translatedFormat('M Y'),
                'count' => $trendData[$key] ?? 0,
            ];
        }

        // Alert flags
        $alerts = [];
        if ($totalDamagePercent > 10) {
            $alerts[] = ['type' => 'warning', 'message' => "Kerusakan mencapai {$totalDamagePercent}% — Perlu perhatian manajemen"];
        }
        if ($hilang > 0) {
            $alerts[] = ['type' => 'danger', 'message' => "Terdapat {$hilang} unit hilang — Perlu perhatian manajemen"];
        }

        return [
            'total' => $total,
            'rusak_ringan' => $rusakRingan,
            'rusak_berat' => $rusakBerat,
            'hilang' => $hilang,
            'pct_rusak_ringan' => $pctRusakRingan,
            'pct_rusak_berat' => $pctRusakBerat,
            'pct_hilang' => $pctHilang,
            'total_damage_pct' => $totalDamagePercent,
            'monthly_trend' => $monthlyTrend,
            'alerts' => $alerts,
        ];
    }

    // ─── Section 5: Return Time Analysis ──────────────────────────────

    private function returnAnalysis($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId)
    {
        $returnBase = Pengembalian::query()
            ->join('peminjaman', 'pengembalian.peminjaman_id', '=', 'peminjaman.id');

        $this->applyReturnFilters($returnBase, $dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId);

        $stats = (clone $returnBase)
            ->selectRaw("
                COUNT(*) as total,
                SUM(CASE WHEN pengembalian.tgl_pengembalian > peminjaman.tgl_kembali THEN 1 ELSE 0 END) as late_count,
                 AVG(CAST(julianday(pengembalian.tgl_pengembalian) - julianday(peminjaman.tgl_pinjam) AS INTEGER)) as avg_duration
            ")
            ->first();

        $totalReturns = $stats->total ?? 0;
        $lateCount = $stats->late_count ?? 0;
        $avgDuration = $stats->avg_duration ?? 0;

        $onTimeCount = $totalReturns - $lateCount;
        $latePct = $totalReturns > 0 ? round(($lateCount / $totalReturns) * 100, 1) : 0;

        // Monthly late trend via Aggregation
        $startWindow = now()->subMonths(11)->startOfMonth();
        $endWindow = now()->endOfMonth();

        $trendQuery = Pengembalian::join('peminjaman', 'pengembalian.peminjaman_id', '=', 'peminjaman.id')
            ->selectRaw("
                strftime('%Y-%m', pengembalian.tgl_pengembalian) as month_key,
                COUNT(*) as total,
                SUM(CASE WHEN pengembalian.tgl_pengembalian > peminjaman.tgl_kembali THEN 1 ELSE 0 END) as late
            ")
            ->whereBetween('pengembalian.tgl_pengembalian', [$startWindow, $endWindow])
            ->groupBy('month_key');

        $trendData = $trendQuery->get()->keyBy('month_key');

        $lateTrend = [];
        for ($i = 11; $i >= 0; $i--) {
            $month = now()->subMonths($i);
            $key = $month->format('Y-m');
            $data = $trendData[$key] ?? (object) ['total' => 0, 'late' => 0];
            $mTotal = $data->total;
            $mLate = $data->late;

            $lateTrend[] = [
                'month' => $key,
                'label' => $month->translatedFormat('M Y'),
                'total' => $mTotal,
                'late' => $mLate,
                'on_time' => $mTotal - $mLate,
                'late_pct' => $mTotal > 0 ? round(($mLate / $mTotal) * 100, 1) : 0,
            ];
        }

        return [
            'total_returns' => $totalReturns,
            'avg_duration' => round((float) $avgDuration, 1),
            'late_count' => (int) $lateCount,
            'on_time_count' => (int) $onTimeCount,
            'late_pct' => $latePct,
            'pie' => [
                ['name' => 'Tepat Waktu', 'value' => (int) $onTimeCount],
                ['name' => 'Terlambat', 'value' => (int) $lateCount],
            ],
            'late_trend' => $lateTrend,
        ];
    }

    private function applyReturnFilters($query, $dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId)
    {
        if ($dateFrom)
            $query->whereDate('pengembalian.tgl_pengembalian', '>=', $dateFrom);
        if ($dateTo)
            $query->whereDate('pengembalian.tgl_pengembalian', '<=', $dateTo);
        if ($categoryId) {
            $query->whereHas('peminjaman.sarpras', fn($q) => $q->where('category_id', $categoryId));
        }
        if ($lokasiId) {
            $query->where('peminjaman.lokasi_asal_id', $lokasiId);
        }
        if ($departemenId) {
            $query->whereHas('peminjaman.lokasiAsal', fn($q) => $q->where('departemen_id', $departemenId));
        }
    }

    // ─── Section 6: Department / Location Analysis ────────────────────

    private function deptLocationAnalysis($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId)
    {
        // Per-department loan count
        // Group by department via joined tables
        $deptData = Peminjaman::join('lokasi', 'peminjaman.lokasi_asal_id', '=', 'lokasi.id')
            ->join('departemen', 'lokasi.departemen_id', '=', 'departemen.id')
            ->selectRaw("
                departemen.nama_departemen as name,
                COUNT(peminjaman.id) as count
            ")
            ->when($dateFrom, fn($q) => $q->whereDate('peminjaman.tgl_pinjam', '>=', $dateFrom))
            ->when($dateTo, fn($q) => $q->whereDate('peminjaman.tgl_pinjam', '<=', $dateTo))
            ->when($categoryId, fn($q) => $q->whereHas('sarpras', fn($sq) => $sq->where('category_id', $categoryId)))
            ->groupBy('departemen.id', 'departemen.nama_departemen')
            ->orderByDesc('count')
            ->get();

        // Per-location asset count + utilization
        // We need total units per location AND loan count per location
        // This is tricky to do in one query without subqueries or multiple groupBy.
        // Let's do 2 efficient queries.

        // 1. Loan counts per location
        $loanCounts = Peminjaman::selectRaw('lokasi_asal_id, COUNT(*) as count')
            ->when($dateFrom, fn($q) => $q->whereDate('tgl_pinjam', '>=', $dateFrom))
            ->when($dateTo, fn($q) => $q->whereDate('tgl_pinjam', '<=', $dateTo))
            ->when($categoryId, fn($q) => $q->whereHas('sarpras', fn($sq) => $sq->where('category_id', $categoryId)))
            ->groupBy('lokasi_asal_id')
            ->pluck('count', 'lokasi_asal_id');

        // 2. Unit stats per location
        $unitStats = SarprasUnit::selectRaw("
                lokasi_id,
                COUNT(*) as total_units,
                SUM(CASE WHEN status = 'on_loan' THEN 1 ELSE 0 END) as on_loan
            ")
            ->where('status', '!=', 'inactive')
            ->groupBy('lokasi_id')
            ->get()
            ->keyBy('lokasi_id');

        // Combine
        $lokasiQuery = Lokasi::select('id', 'nama_lokasi');
        if ($departemenId)
            $lokasiQuery->where('departemen_id', $departemenId);

        $lokasiData = $lokasiQuery->get()->map(function ($loc) use ($loanCounts, $unitStats) {
            $stats = $unitStats[$loc->id] ?? (object) ['total_units' => 0, 'on_loan' => 0];
            $totalUnits = $stats->total_units;
            $onLoan = $stats->on_loan;
            $loans = $loanCounts[$loc->id] ?? 0;

            if ($totalUnits == 0)
                return null;

            return [
                'name' => $loc->nama_lokasi,
                'total_units' => $totalUnits,
                'on_loan' => $onLoan,
                'loan_count' => $loans,
                'utilization' => $totalUnits > 0 ? round(($onLoan / $totalUnits) * 100, 1) : 0,
            ];
        })->filter()->values();

        return [
            'per_department' => $deptData,
            'per_location' => $lokasiData,
        ];
    }

    // ─── Section 7: Condition History ─────────────────────────────────

    private function conditionHistoryStats($dateFrom, $dateTo, $departemenId, $categoryId, $lokasiId)
    {
        $year = now()->year;

        $baseQuery = SarprasConditionHistory::whereYear('created_at', $year);
        if ($categoryId) {
            $baseQuery->whereHas('sarpras', fn($q) => $q->where('category_id', $categoryId));
        }
        // Location filter might be harder on history if it doesn't store location snapshot.
        // Assuming we rely on current unit location or ignore location for history if not linked.

        $totalChanges = (clone $baseQuery)->count();

        // Top items with most condition changes
        $topChanging = (clone $baseQuery)
            ->select('sarpras_id', DB::raw('count(*) as change_count'))
            ->groupBy('sarpras_id')
            ->orderByDesc('change_count')
            ->limit(10)
            ->with('sarpras:id,nama,kode')
            ->get()
            ->map(fn($row) => [
                'name' => $row->sarpras->nama ?? 'Unknown',
                'code' => $row->sarpras->kode ?? '-',
                'change_count' => $row->change_count,
            ]);

        // Monthly condition change trend (current year)
        $monthlyCounts = (clone $baseQuery)
            ->selectRaw("strftime('%Y-%m', created_at) as month_key, COUNT(*) as count")
            ->groupBy('month_key')
            ->pluck('count', 'month_key');

        $monthlyChanges = [];
        for ($m = 1; $m <= 12; $m++) {
            $date = Carbon::create($year, $m, 1);
            $key = $date->format('Y-m');
            $monthlyChanges[] = [
                'month' => $key,
                'label' => $date->translatedFormat('M'),
                'count' => $monthlyCounts[$key] ?? 0,
            ];
        }

        return [
            'total_changes' => $totalChanges,
            'top_changing' => $topChanging,
            'monthly_changes' => $monthlyChanges,
        ];
    }

    // ─── Export: PDF ───────────────────────────────────────────────────

    public function exportPdf(Request $request)
    {
        $data = $this->getData($request)->getData(true);

        $html = view('exports.executive-dashboard-pdf', [
            'data' => $data,
            'generated' => now()->translatedFormat('d F Y H:i'),
        ])->render();

        return response($html)
            ->header('Content-Type', 'text/html')
            ->header('Content-Disposition', 'attachment; filename="executive-dashboard-' . now()->format('Y-m-d') . '.html"');
    }

    // ─── Export: Excel (JSON for client-side xlsx) ─────────────────────

    public function exportExcel(Request $request)
    {
        // Return the same JSON data — the frontend uses xlsx library to build the file
        return $this->getData($request);
    }
}
