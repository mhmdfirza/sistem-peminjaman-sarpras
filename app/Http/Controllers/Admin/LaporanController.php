<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use App\Models\Pengembalian;
use App\Models\Pengaduan;
use App\Models\Sarpras;
use App\Models\SarprasUnit;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class LaporanController extends Controller
{
    /**
     * Borrowing report
     */
    public function peminjaman(Request $request)
    {
        $query = Peminjaman::with(['user', 'sarpras', 'petugas', 'lokasiAsal']);

        // Apply filters
        $this->applyDateFilter($query, $request, 'tgl_pinjam');

        if ($request->filled('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        if ($request->filled('kategori')) {
            $query->whereHas('sarpras', function ($q) use ($request) {
                $q->where('category_id', $request->kategori);
            });
        }

        if ($request->filled('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        $data = $query->latest('tgl_pinjam')->get();

        // Calculate statistics
        $stats = [
            'total' => $data->count(),
            'menunggu' => $data->where('status', Peminjaman::STATUS_PENDING)->count(),
            'disetujui' => $data->where('status', Peminjaman::STATUS_APPROVED)->count(),
            'ditolak' => $data->where('status', Peminjaman::STATUS_REJECTED)->count(),
            'dipinjam' => $data->where('status', Peminjaman::STATUS_ON_LOAN)->count(),
            'dikembalikan' => $data->where('status', Peminjaman::STATUS_RETURNED)->count(),
        ];

        return Inertia::render('admin/laporan/index', [
            'data' => $data,
            'stats' => $stats,
            'filters' => $request->only(['start_date', 'end_date', 'status', 'kategori', 'user_id']),
        ]);
    }

    /**
     * Return report
     */
    public function pengembalian(Request $request)
    {
        $query = Pengembalian::with(['peminjaman.user', 'peminjaman.sarpras', 'petugas']);

        $this->applyDateFilter($query, $request, 'tgl_pengembalian');

        if ($request->filled('kondisi')) {
            $query->where('kondisi_saat_pengembalian', $request->kondisi);
        }

        $data = $query->latest('tgl_pengembalian')->get();

        // Calculate statistics
        $stats = [
            'total' => $data->count(),
            'baik' => $data->where('kondisi_saat_pengembalian', 'baik')->count(),
            'rusak_ringan' => $data->where('kondisi_saat_pengembalian', 'rusak_ringan')->count(),
            'rusak_berat' => $data->where('kondisi_saat_pengembalian', 'rusak_berat')->count(),
            'hilang' => $data->where('kondisi_saat_pengembalian', 'hilang')->count(),
        ];

        return Inertia::render('admin/laporan/index', [
            'data' => $data,
            'stats' => $stats,
            'filters' => $request->only(['start_date', 'end_date', 'kondisi']),
        ]);
    }

    /**
     * Asset condition report
     */
    public function kondisiBarang(Request $request)
    {
        // Changed to SarprasUnit to reflect physical item conditions
        $query = SarprasUnit::with(['sarpras.category', 'lokasi']);

        if ($request->filled('kondisi')) {
            $query->where('kondisi', $request->kondisi);
        }

        if ($request->filled('kategori')) {
            $query->whereHas('sarpras', function ($q) use ($request) {
                $q->where('category_id', $request->kategori);
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $data = $query->get();

        // Calculate statistics
        $stats = [
            'total' => $data->count(),
            'baik' => $data->where('kondisi', 'baik')->count(),
            'rusak_ringan' => $data->where('kondisi', 'rusak_ringan')->count(),
            'rusak_berat' => $data->where('kondisi', 'rusak_berat')->count(),
            // Mapping status: 'tersedia' -> 'available'
            'tersedia' => $data->where('status', 'available')->count(),
            'tidak_tersedia' => $data->where('status', '!=', 'available')->count(),
        ];

        return Inertia::render('admin/laporan/index', [
            'data' => $data,
            'stats' => $stats,
            'filters' => $request->only(['kondisi', 'kategori', 'status']),
        ]);
    }

    /**
     * Complaint report
     */
    public function pengaduan(Request $request)
    {
        $query = Pengaduan::with(['user', 'petugas', 'catatanPengaduan']);

        $this->applyDateFilter($query, $request);

        if ($request->filled('status')) {
            $query->byStatus($request->status);
        }

        $data = $query->latest()->get();

        // Calculate statistics
        $stats = [
            'total' => $data->count(),
            'baru' => $data->where('status', Pengaduan::STATUS_OPEN)->count(),
            'diproses' => $data->where('status', Pengaduan::STATUS_IN_PROGRESS)->count(),
            'selesai' => $data->where('status', Pengaduan::STATUS_RESOLVED)->count(),
        ];

        return Inertia::render('admin/laporan/index', [
            'data' => $data,
            'stats' => $stats,
            'filters' => $request->only(['start_date', 'end_date', 'status']),
        ]);
    }

    /**
     * Asset Health Dashboard - Comprehensive Analytics Report
     * 
     * Computes high-level KPIs, identifies the most frequently damaged assets,
     * tracks lost items, and automatically generates maintenance recommendations
     * based on historical failure rates.
     */
    public function assetHealth(Request $request)
    {
        // Apply filters
        $startDate = $request->input('start_date');
        $endDate = $request->input('end_date');
        $locationId = $request->input('location_id');
        $kategori = $request->input('kategori');

        // === 1. SUMMARY KPIs ===
        $totalAssets = SarprasUnit::count();
        $severelyDamaged = SarprasUnit::where('kondisi', 'rusak_berat')->count();
        $needsMaintenance = SarprasUnit::where('kondisi', 'rusak_ringan')->count();
        $lostCount = Pengembalian::where('kondisi_saat_pengembalian', 'hilang')->count();
        $goodCondition = SarprasUnit::where('kondisi', 'baik')->count();
        $healthyPercent = $totalAssets > 0 ? round(($goodCondition / $totalAssets) * 100, 1) : 0;

        // New: Maintenance Overdue Count
        $overdueMaintenance = SarprasUnit::whereNotNull('tanggal_maintenance')
            ->where('tanggal_maintenance', '<', now())
            ->count();

        $summary = [
            'totalAssets' => $totalAssets,
            'goodAssets' => $goodCondition,
            'severelyDamaged' => $severelyDamaged,
            'needsMaintenance' => $needsMaintenance, // Based on condition
            'overdueMaintenance' => $overdueMaintenance, // Based on schedule
            'lostAssets' => $lostCount,
            'healthyPercent' => $healthyPercent,
        ];

        // === DAMAGED ASSETS TABLE ===
        $damagedAssetsQuery = SarprasUnit::with(['sarpras.category', 'lokasi'])
            ->whereIn('kondisi', ['rusak_berat', 'rusak_ringan']);

        if ($locationId && $locationId !== 'all') {
            $damagedAssetsQuery->where('lokasi_id', $locationId);
        }
        if ($kategori && $kategori !== 'all') {
            $damagedAssetsQuery->whereHas('sarpras', function ($q) use ($kategori) {
                $q->where('category_id', $kategori);
            });
        }

        $damagedAssets = $damagedAssetsQuery->latest('updated_at')->take(10)->get()->map(function ($item) {
            return [
                'id' => $item->id,
                'nama_aset' => $item->sarpras->nama ?? 'Unknown',
                'kode_inventaris' => $item->kode_inventaris,
                'kategori' => $item->sarpras->category->nama_kategori ?? 'Tidak ada',
                'lokasi' => $item->lokasi->nama ?? 'Tidak diketahui',
                'kondisi_terakhir' => $item->kondisi,
                'tanggal_update' => $item->updated_at->format('Y-m-d'),
                'durasi_rusak_hari' => $item->updated_at->diffInDays(now()),
                'status_maintenance' => $item->status === 'maintenance' ? 'Dalam Perbaikan' : 'Belum Ditangani',
            ];
        });

        // === 3. TOP 10 DAMAGED ASSETS (Damage Frequency Algorithm) ===
        // This calculates which ITEM TYPES (Master Sarpras) are most frequently damaged
        // by joining historical return records (Pengembalian) with their condition state.
        $topDamaged = DB::table('pengembalian')
            ->join('peminjaman', 'pengembalian.peminjaman_id', '=', 'peminjaman.id')
            ->join('sarpras', 'peminjaman.sarpras_id', '=', 'sarpras.id')
            ->leftJoin('categories', 'sarpras.category_id', '=', 'categories.id')
            ->whereIn('pengembalian.kondisi_saat_pengembalian', ['rusak_ringan', 'rusak_berat', 'hilang'])
            ->whereNull('sarpras.deleted_at')
            ->select(
                'sarpras.id',
                'sarpras.nama as nama_aset',
                'categories.nama_kategori as kategori',
                DB::raw('COUNT(*) as jumlah_kerusakan'),
                DB::raw('MAX(pengembalian.tgl_pengembalian) as kerusakan_terakhir')
            )
            ->groupBy('sarpras.id', 'sarpras.nama', 'categories.nama_kategori')
            ->orderByDesc('jumlah_kerusakan')
            ->limit(10)
            ->get()
            ->map(function ($item, $index) {
                return [
                    'ranking' => $index + 1,
                    'nama_aset' => $item->nama_aset,
                    'kategori' => $item->kategori ?? 'Tidak ada',
                    'jumlah_kerusakan' => $item->jumlah_kerusakan,
                    'kerusakan_terakhir' => $item->kerusakan_terakhir,
                    'status_saat_ini' => 'N/A', // Master items don't have a single condition
                ];
            });

        // === LOST ASSETS ===
        $lostAssets = Pengembalian::with(['peminjaman.user', 'peminjaman.sarpras.category', 'peminjaman.lokasiAsal'])
            ->where('kondisi_saat_pengembalian', 'hilang')
            ->latest('tgl_pengembalian')
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'nama_aset' => $item->peminjaman->sarpras->nama ?? 'Unknown',
                    'kategori' => $item->peminjaman->sarpras->category->nama_kategori ?? 'Tidak ada',
                    'lokasi_terakhir' => $item->peminjaman->lokasiAsal->nama ?? 'Tidak diketahui',
                    'tanggal_hilang' => $item->tgl_pengembalian,
                    'peminjam_terakhir' => $item->peminjaman->user->name ?? 'Unknown',
                    'nomor_peminjaman' => 'PJM-' . str_pad($item->peminjaman->id, 6, '0', STR_PAD_LEFT),
                    'status_tindak_lanjut' => 'Dilaporkan',
                ];
            });

        // === MAINTENANCE TIMELINE (mock data - would need maintenance_logs table) ===
        $maintenanceTimeline = [];

        // === 6. SMART RECOMMENDATION ENGINE ===
        // Generate actionable recommendations based on historical damage frequency
        // for the top damaged items.
        $recommendations = collect($topDamaged)->take(4)->map(function ($item, $index) {
            $recommendation = '';
            $alasan = '';

            // Heuristic thresholds for automated maintenance decisions
            if ($item['jumlah_kerusakan'] >= 10) {
                $recommendation = 'Ganti Unit';
                $alasan = "Frekuensi kerusakan sangat tinggi ({$item['jumlah_kerusakan']}x), biaya maintenance melebihi harga baru";
            } elseif ($item['jumlah_kerusakan'] >= 5) {
                $recommendation = 'Maintenance Rutin';
                $alasan = "Kerusakan cukup sering ({$item['jumlah_kerusakan']}x), perlu maintenance preventif berkala";
            } else {
                $recommendation = 'Monitor';
                $alasan = "Pola kerusakan masih dalam batas wajar, lakukan monitoring berkala";
            }

            return [
                'id' => $index + 1,
                'nama_aset' => $item['nama_aset'],
                'kategori' => $item['kategori'],
                'frekuensi_rusak' => $item['jumlah_kerusakan'],
                'kondisi_terakhir' => 'N/A',
                'rekomendasi' => $recommendation,
                'alasan' => $alasan,
            ];
        });

        // === CHART DATA ===

        // Condition Distribution (Pie Chart)
        $conditionDistribution = [
            ['name' => 'Baik', 'value' => SarprasUnit::where('kondisi', 'baik')->count(), 'color' => '#10b981'],
            ['name' => 'Rusak Ringan', 'value' => SarprasUnit::where('kondisi', 'rusak_ringan')->count(), 'color' => '#f59e0b'],
            ['name' => 'Rusak Berat', 'value' => SarprasUnit::where('kondisi', 'rusak_berat')->count(), 'color' => '#ef4444'],
            ['name' => 'Hilang', 'value' => $lostCount, 'color' => '#6b7280'],
        ];

        // Damage by Category (Bar Chart)
        $damageByCategory = DB::table('sarpras_units')
            ->join('sarpras', 'sarpras_units.sarpras_id', '=', 'sarpras.id')
            ->leftJoin('categories', 'sarpras.category_id', '=', 'categories.id')
            ->whereIn('sarpras_units.kondisi', ['rusak_ringan', 'rusak_berat'])
            ->whereNull('sarpras_units.deleted_at')
            ->select('categories.nama_kategori as kategori', DB::raw('COUNT(*) as jumlah'))
            ->groupBy('categories.nama_kategori')
            ->get()
            ->map(function ($item) {
                return [
                    'kategori' => $item->kategori ?? 'Tidak ada',
                    'jumlah' => $item->jumlah,
                ];
            });

        // Monthly Damage Trend (Line Chart) - last 7 months
        $monthlyTrend = DB::table('pengembalian')
            ->whereIn('kondisi_saat_pengembalian', ['rusak_ringan', 'rusak_berat', 'hilang'])
            ->where('tgl_pengembalian', '>=', now()->subMonths(7))
            ->select(
                DB::raw("DATE_FORMAT(tgl_pengembalian, '%b') as bulan"),
                DB::raw('COUNT(*) as jumlah_rusak')
            )
            ->groupBy(DB::raw("DATE_FORMAT(tgl_pengembalian, '%Y-%m')"), 'bulan')
            ->orderBy(DB::raw("DATE_FORMAT(tgl_pengembalian, '%Y-%m')"))
            ->get();

        return Inertia::render('admin/asset-health/index', [
            'summary' => $summary,
            'damagedAssets' => $damagedAssets,
            'topDamagedAssets' => $topDamaged,
            'lostAssets' => $lostAssets,
            'maintenanceTimeline' => $maintenanceTimeline,
            'recommendations' => $recommendations,
            'conditionDistribution' => $conditionDistribution,
            'damageByCategory' => $damageByCategory,
            'monthlyDamageTrend' => $monthlyTrend,
            'filters' => $request->only(['start_date', 'end_date', 'location_id', 'kategori']),
        ]);
    }

    /**
     * Export report to PDF
     */
    public function exportPDF(string $type, Request $request)
    {
        $data = null;
        $title = '';
        $viewName = '';

        switch ($type) {
            case 'peminjaman':
                $data = $this->getPeminjamanData($request);
                $title = 'Laporan Peminjaman';
                $viewName = 'reports.peminjaman';
                break;
            case 'pengembalian':
                $data = $this->getPengembalianData($request);
                $title = 'Laporan Pengembalian';
                $viewName = 'reports.pengembalian';
                break;
            case 'kondisi-barang':
                $data = $this->getKondisiBarangData($request);
                $title = 'Laporan Kondisi Barang';
                $viewName = 'reports.kondisi-barang';
                break;
            case 'pengaduan':
                $data = $this->getPengaduanData($request);
                $title = 'Laporan Pengaduan';
                $viewName = 'reports.pengaduan';
                break;
            case 'asset-health':
                $data = $this->getAssetHealthData($request);
                $title = 'Laporan Asset Health';
                $viewName = 'reports.asset-health';
                break;
            default:
                abort(404);
        }

        $pdf = Pdf::loadView($viewName, [
            'data' => $data,
            'title' => $title,
            'generated_at' => now()->format('d/m/Y H:i'),
            'filters' => $request->all(),
        ]);

        return $pdf->download($type . '-' . now()->format('Y-m-d') . '.pdf');
    }

    /**
     * Export report to Excel
     */
    public function exportExcel(string $type, Request $request)
    {
        switch ($type) {
            case 'peminjaman':
                $data = $this->getPeminjamanData($request);
                $data = $data->map(function ($item) {
                    return [
                        'ID' => 'PJM-' . str_pad($item->id, 6, '0', STR_PAD_LEFT),
                        'Nama Peminjam' => $item->user?->name ?? '-',
                        'Nama Aset' => $item->sarpras?->nama ?? '-',
                        'Lokasi Asal' => $item->lokasiAsal?->nama ?? '-',
                        'Tanggal Peminjaman' => $item->tgl_pinjam?->format('d/m/Y') ?? '-',
                        'Tanggal Kembali' => $item->tgl_kembali?->format('d/m/Y') ?? '-',
                        'Status' => ucwords(str_replace('_', ' ', $item->status ?? '')),
                    ];
                });
                return (new \App\Exports\GenericExport($data->toArray(), ['ID Peminjaman', 'Nama Peminjam', 'Nama Aset', 'Lokasi Asal', 'Tanggal Peminjaman', 'Tanggal Kembali', 'Status']))->download('peminjaman-' . now()->format('Y-m-d') . '.xlsx');
                break;

            case 'pengembalian':
                $data = $this->getPengembalianData($request);
                $data = $data->map(function ($item) {
                    return [
                        'ID' => 'PGK-' . str_pad($item->id, 6, '0', STR_PAD_LEFT),
                        'Nama Peminjam' => $item->peminjaman?->user?->name ?? '-',
                        'Nama Aset' => $item->peminjaman?->sarpras?->nama ?? '-',
                        'Tanggal Pengembalian' => $item->tgl_pengembalian?->format('d/m/Y') ?? '-',
                        'Kondisi' => ucwords(str_replace('_', ' ', $item->kondisi_saat_pengembalian ?? '')),
                        'Keterangan' => $item->keterangan ?? '-',
                    ];
                });
                return (new \App\Exports\GenericExport($data->toArray(), ['ID Pengembalian', 'Nama Peminjam', 'Nama Aset', 'Tanggal Pengembalian', 'Kondisi', 'Keterangan']))->download('pengembalian-' . now()->format('Y-m-d') . '.xlsx');
                break;

            case 'kondisi-barang':
                $data = $this->getKondisiBarangData($request);
                $data = $data->map(function ($item) {
                    return [
                        'Nama Aset' => $item->sarpras?->nama ?? 'Unknown',
                        'Kode Inventaris' => $item->kode_inventaris,
                        'Kategori' => $item->sarpras?->category?->nama_kategori ?? '-',
                        'Lokasi' => $item->lokasi?->nama ?? '-',
                        'Kondisi Saat Ini' => ucwords(str_replace('_', ' ', $item->kondisi ?? '')),
                        'Status' => ucwords(str_replace('_', ' ', $item->status ?? '')),
                        'Tanggal Update' => $item->updated_at?->format('d/m/Y') ?? '-',
                    ];
                });
                return (new \App\Exports\GenericExport($data->toArray(), ['Nama Aset', 'Kode Inventaris', 'Kategori', 'Lokasi', 'Kondisi Saat Ini', 'Status', 'Tanggal Update']))->download('kondisi-barang-' . now()->format('Y-m-d') . '.xlsx');
                break;

            case 'pengaduan':
                $data = $this->getPengaduanData($request);
                $data = $data->map(function ($item) {
                    return [
                        'ID' => 'ADU-' . str_pad($item->id, 6, '0', STR_PAD_LEFT),
                        'Pelapor' => $item->user?->name ?? '-',
                        'Judul' => $item->judul,
                        'Deskripsi' => substr($item->deskripsi ?? '', 0, 50) . '...',
                        'Status' => ucwords(str_replace('_', ' ', $item->status ?? '')),
                        'Tanggal Lapor' => $item->created_at?->format('d/m/Y') ?? '-',
                    ];
                });
                return (new \App\Exports\GenericExport($data->toArray(), ['ID Pengaduan', 'Pelapor', 'Judul', 'Deskripsi', 'Status', 'Tanggal Lapor']))->download('pengaduan-' . now()->format('Y-m-d') . '.xlsx');
                break;

            case 'asset-health':
                $healthData = $this->getAssetHealthData($request);
                $data = collect($healthData['topDamagedAssets'])->map(function ($item) {
                    return [
                        'Ranking' => $item['ranking'],
                        'Nama Aset' => $item['nama_aset'],
                        'Kategori' => $item['kategori'],
                        'Jumlah Kerusakan' => $item['jumlah_kerusakan'],
                        'Kerusakan Terakhir' => $item['kerusakan_terakhir'],
                        'Kondisi Saat Ini' => 'N/A',
                    ];
                });
                return (new \App\Exports\GenericExport($data->toArray(), ['Ranking', 'Nama Aset', 'Kategori', 'Jumlah Kerusakan', 'Kerusakan Terakhir', 'Kondisi Saat Ini']))->download('asset-health-' . now()->format('Y-m-d') . '.xlsx');
                break;

            default:
                abort(404);
        }
    }

    // Private helper methods
    private function applyDateFilter($query, Request $request, $column = 'created_at')
    {
        if ($request->filled('start_date')) {
            $query->whereDate($column, '>=', $request->start_date);
        }
        if ($request->filled('end_date')) {
            $query->whereDate($column, '<=', $request->end_date);
        }
    }

    private function getPeminjamanData(Request $request)
    {
        $query = Peminjaman::with(['user', 'sarpras', 'lokasiAsal', 'petugas']);
        $this->applyDateFilter($query, $request, 'tgl_pinjam');
        if ($request->filled('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }
        return $query->latest('tgl_pinjam')->get();
    }

    private function getPengembalianData(Request $request)
    {
        $query = Pengembalian::with(['peminjaman.user', 'peminjaman.sarpras', 'petugas']);
        $this->applyDateFilter($query, $request, 'tgl_pengembalian');
        if ($request->filled('kondisi') && $request->kondisi !== 'all') {
            $query->where('kondisi_saat_pengembalian', $request->kondisi);
        }
        return $query->latest('tgl_pengembalian')->get();
    }

    private function getKondisiBarangData(Request $request)
    {
        $query = SarprasUnit::with(['sarpras.category', 'lokasi']);

        if ($request->filled('kondisi') && $request->kondisi !== 'all') {
            $query->where('kondisi', $request->kondisi);
        }

        if ($request->filled('kategori')) {
            $query->whereHas('sarpras', function ($q) use ($request) {
                $q->where('category_id', $request->kategori);
            });
        }

        return $query->get();
    }

    private function getPengaduanData(Request $request)
    {
        $query = Pengaduan::with(['user', 'petugas']);
        $this->applyDateFilter($query, $request);
        if ($request->filled('status') && $request->status !== 'all') {
            $query->byStatus($request->status);
        }
        return $query->latest()->get();
    }

    private function getAssetHealthData(Request $request)
    {
        $startDate = $request->input('start_date');
        $endDate = $request->input('end_date');
        $locationId = $request->input('location_id');
        $kategori = $request->input('kategori');

        // === SUMMARY KPIs ===
        $totalAssets = SarprasUnit::count();
        $severelyDamaged = SarprasUnit::where('kondisi', 'rusak_berat')->count();
        $needsMaintenance = SarprasUnit::where('kondisi', 'rusak_ringan')->count();
        $lostCount = Pengembalian::where('kondisi_saat_pengembalian', 'hilang')->count();
        $goodCondition = SarprasUnit::where('kondisi', 'baik')->count();
        $healthyPercent = $totalAssets > 0 ? round(($goodCondition / $totalAssets) * 100, 1) : 0;

        // === TOP 10 DAMAGED ASSETS ===
        $topDamaged = DB::table('pengembalian')
            ->join('peminjaman', 'pengembalian.peminjaman_id', '=', 'peminjaman.id')
            ->join('sarpras', 'peminjaman.sarpras_id', '=', 'sarpras.id')
            ->leftJoin('categories', 'sarpras.category_id', '=', 'categories.id')
            ->whereIn('pengembalian.kondisi_saat_pengembalian', ['rusak_ringan', 'rusak_berat', 'hilang'])
            ->whereNull('sarpras.deleted_at')
            ->select(
                'sarpras.id',
                'sarpras.nama as nama_aset',
                'categories.nama_kategori as kategori',
                DB::raw('COUNT(*) as jumlah_kerusakan'),
                DB::raw('MAX(pengembalian.tgl_pengembalian) as kerusakan_terakhir')
            )
            ->groupBy('sarpras.id', 'sarpras.nama', 'categories.nama_kategori')
            ->orderByDesc('jumlah_kerusakan')
            ->limit(10)
            ->get()
            ->map(function ($item, $index) {
                return [
                    'ranking' => $index + 1,
                    'nama_aset' => $item->nama_aset,
                    'kategori' => $item->kategori ?? 'Tidak ada',
                    'jumlah_kerusakan' => $item->jumlah_kerusakan,
                    'kerusakan_terakhir' => $item->kerusakan_terakhir,
                    'status_saat_ini' => 'N/A',
                ];
            });

        return [
            'summary' => [
                'totalAssets' => $totalAssets,
                'severelyDamaged' => $severelyDamaged,
                'needsMaintenance' => $needsMaintenance,
                'lostAssets' => $lostCount,
                'healthyPercent' => $healthyPercent,
            ],
            'topDamagedAssets' => $topDamaged,
        ];
    }
}
