<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Peminjaman;
use App\Models\Pengembalian;
use App\Models\Pengaduan;
use App\Models\Sarpras;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class LaporanController extends Controller
{
    /**
     * Borrowing report
     */
    public function peminjaman(Request $request)
    {
        $query = Peminjaman::with(['user', 'sarpras', 'lokasiAsal', 'petugas']);

        // Apply filters
        $this->applyDateFilter($query, $request);

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('kategori')) {
            $query->whereHas('sarpras', function ($q) use ($request) {
                $q->where('kategori', $request->kategori);
            });
        }

        if ($request->filled('user_id')) {
            $query->where('user_id', $request->user_id);
        }

        $data = $query->latest()->get();

        // Calculate statistics
        $stats = [
            'total' => $data->count(),
            'menunggu' => $data->where('status', Peminjaman::STATUS_MENUNGGU)->count(),
            'disetujui' => $data->where('status', Peminjaman::STATUS_DISETUJUI)->count(),
            'ditolak' => $data->where('status', Peminjaman::STATUS_DITOLAK)->count(),
            'dipinjam' => $data->where('status', Peminjaman::STATUS_DIPINJAM)->count(),
            'dikembalikan' => $data->where('status', Peminjaman::STATUS_DIKEMBALIKAN)->count(),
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
            $query->where('kondisi_alat', $request->kondisi);
        }

        $data = $query->latest('tgl_pengembalian')->get();

        // Calculate statistics
        $stats = [
            'total' => $data->count(),
            'baik' => $data->where('kondisi_alat', Pengembalian::KONDISI_BAIK)->count(),
            'rusak_ringan' => $data->where('kondisi_alat', Pengembalian::KONDISI_RUSAK_RINGAN)->count(),
            'rusak_berat' => $data->where('kondisi_alat', Pengembalian::KONDISI_RUSAK_BERAT)->count(),
            'hilang' => $data->where('kondisi_alat', Pengembalian::KONDISI_HILANG)->count(),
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
        $query = Sarpras::with(['lokasi', 'category']);

        if ($request->filled('kondisi')) {
            $query->where('kondisi_saat_ini', $request->kondisi);
        }

        if ($request->filled('kategori')) {
            $query->where('kategori', $request->kategori);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $data = $query->get();

        // Calculate statistics
        $stats = [
            'total' => $data->count(),
            'baik' => $data->where('kondisi_saat_ini', Pengembalian::KONDISI_BAIK)->count(),
            'rusak_ringan' => $data->where('kondisi_saat_ini', Pengembalian::KONDISI_RUSAK_RINGAN)->count(),
            'rusak_berat' => $data->where('kondisi_saat_ini', Pengembalian::KONDISI_RUSAK_BERAT)->count(),
            'tersedia' => $data->where('status', 'tersedia')->count(),
            'tidak_tersedia' => $data->where('status', 'tidak_tersedia')->count(),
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
            'baru' => $data->where('status', Pengaduan::STATUS_BARU)->count(),
            'diproses' => $data->where('status', Pengaduan::STATUS_DIPROSES)->count(),
            'selesai' => $data->where('status', Pengaduan::STATUS_SELESAI)->count(),
        ];

        return Inertia::render('admin/laporan/index', [
            'data' => $data,
            'stats' => $stats,
            'filters' => $request->only(['start_date', 'end_date', 'status']),
        ]);
    }

    /**
     * Asset Health Dashboard - Comprehensive Report
     */
    public function assetHealth(Request $request)
    {
        // Apply filters
        $startDate = $request->input('start_date');
        $endDate = $request->input('end_date');
        $locationId = $request->input('location_id');
        $kategori = $request->input('kategori');

        // === SUMMARY KPIs ===
        $totalAssets = Sarpras::count();
        $severelyDamaged = Sarpras::where('kondisi_saat_ini', 'Rusak Berat')->count();
        $needsMaintenance = Sarpras::where('kondisi_saat_ini', 'Rusak Ringan')->count();
        $lostCount = Pengembalian::where('kondisi_alat', Pengembalian::KONDISI_HILANG)->count();
        $goodCondition = Sarpras::where('kondisi_saat_ini', 'Baik')->count();
        $healthyPercent = $totalAssets > 0 ? round(($goodCondition / $totalAssets) * 100, 1) : 0;

        $summary = [
            'totalAssets' => $totalAssets,
            'severelyDamaged' => $severelyDamaged,
            'needsMaintenance' => $needsMaintenance,
            'lostAssets' => $lostCount,
            'healthyPercent' => $healthyPercent,
        ];

        // === DAMAGED ASSETS TABLE ===
        $damagedAssetsQuery = Sarpras::with(['lokasi', 'category'])
            ->whereIn('kondisi_saat_ini', ['Rusak Berat', 'Rusak Ringan']);

        if ($locationId && $locationId !== 'all') {
            $damagedAssetsQuery->where('lokasi_id', $locationId);
        }
        if ($kategori && $kategori !== 'all') {
            $damagedAssetsQuery->where('kategori', $kategori);
        }

        $damagedAssets = $damagedAssetsQuery->latest('updated_at')->take(10)->get()->map(function ($item) {
            return [
                'id' => $item->id,
                'nama_aset' => $item->nama,
                'kategori' => $item->kategori ?? 'Tidak ada',
                'lokasi' => $item->lokasi->nama ?? 'Tidak diketahui',
                'kondisi_terakhir' => $item->kondisi_saat_ini,
                'tanggal_update' => $item->updated_at->format('Y-m-d'),
                'durasi_rusak_hari' => $item->updated_at->diffInDays(now()),
                'status_maintenance' => $item->status === 'tersedia' ? 'Belum Ditangani' : 'Dalam Perbaikan',
            ];
        });

        // === TOP 10 DAMAGED ASSETS ===
        $topDamaged = DB::table('pengembalian')
            ->join('peminjaman', 'pengembalian.peminjaman_id', '=', 'peminjaman.id')
            ->join('sarpras', 'peminjaman.sarpras_id', '=', 'sarpras.id')
            ->whereIn('pengembalian.kondisi_alat', ['Rusak Ringan', 'Rusak Berat', 'Hilang'])
            ->select(
                'sarpras.id',
                'sarpras.nama as nama_aset',
                'sarpras.kategori',
                'sarpras.kondisi_saat_ini as status_saat_ini',
                DB::raw('COUNT(*) as jumlah_kerusakan'),
                DB::raw('MAX(pengembalian.tgl_pengembalian) as kerusakan_terakhir')
            )
            ->groupBy('sarpras.id', 'sarpras.nama', 'sarpras.kategori', 'sarpras.kondisi_saat_ini')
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
                    'status_saat_ini' => $item->status_saat_ini ?? 'Baik',
                ];
            });

        // === LOST ASSETS ===
        $lostAssets = Pengembalian::with(['peminjaman.user', 'peminjaman.sarpras', 'peminjaman.lokasiAsal'])
            ->where('kondisi_alat', 'Hilang')
            ->latest('tgl_pengembalian')
            ->get()
            ->map(function ($item) {
                return [
                    'id' => $item->id,
                    'nama_aset' => $item->peminjaman->sarpras->nama ?? 'Unknown',
                    'kategori' => $item->peminjaman->sarpras->kategori ?? 'Tidak ada',
                    'lokasi_terakhir' => $item->peminjaman->lokasiAsal->nama ?? 'Tidak diketahui',
                    'tanggal_hilang' => $item->tgl_pengembalian,
                    'peminjam_terakhir' => $item->peminjaman->user->name ?? 'Unknown',
                    'nomor_peminjaman' => 'PJM-' . str_pad($item->peminjaman->id, 6, '0', STR_PAD_LEFT),
                    'status_tindak_lanjut' => 'Dilaporkan',
                ];
            });

        // === MAINTENANCE TIMELINE (mock data - would need maintenance_logs table) ===
        $maintenanceTimeline = [];

        // === RECOMMENDATIONS ===
        // Generate smart recommendations based on damage frequency
        $recommendations = collect($topDamaged)->take(4)->map(function ($item, $index) {
            $recommendation = '';
            $alasan = '';

            if ($item['jumlah_kerusakan'] >= 10) {
                $recommendation = 'Ganti Unit';
                $alasan = "Frekuensi kerusakan sangat tinggi ({$item['jumlah_kerusakan']}x), biaya maintenance melebihi harga baru";
            } elseif ($item['jumlah_kerusakan'] >= 5) {
                $recommendation = 'Maintenance Rutin';
                $alasan = "Kerusakan cukup sering ({$item['jumlah_kerusakan']}x), perlu maintenance preventif berkala";
            } elseif ($item['status_saat_ini'] === 'Rusak Berat') {
                $recommendation = 'Tambah Stok';
                $alasan = "Unit rusak berat, pertimbangkan penambahan stok untuk backup";
            } else {
                $recommendation = 'Monitor';
                $alasan = "Pola kerusakan masih dalam batas wajar, lakukan monitoring berkala";
            }

            return [
                'id' => $index + 1,
                'nama_aset' => $item['nama_aset'],
                'kategori' => $item['kategori'],
                'frekuensi_rusak' => $item['jumlah_kerusakan'],
                'kondisi_terakhir' => $item['status_saat_ini'],
                'rekomendasi' => $recommendation,
                'alasan' => $alasan,
            ];
        });

        // === CHART DATA ===

        // Condition Distribution (Pie Chart)
        $conditionDistribution = [
            ['name' => 'Baik', 'value' => Sarpras::where('kondisi_saat_ini', 'Baik')->count(), 'color' => '#10b981'],
            ['name' => 'Rusak Ringan', 'value' => Sarpras::where('kondisi_saat_ini', 'Rusak Ringan')->count(), 'color' => '#f59e0b'],
            ['name' => 'Rusak Berat', 'value' => Sarpras::where('kondisi_saat_ini', 'Rusak Berat')->count(), 'color' => '#ef4444'],
            ['name' => 'Hilang', 'value' => $lostCount, 'color' => '#6b7280'],
        ];

        // Damage by Category (Bar Chart)
        $damageByCategory = DB::table('sarpras')
            ->whereIn('kondisi_saat_ini', ['Rusak Ringan', 'Rusak Berat'])
            ->select('kategori', DB::raw('COUNT(*) as jumlah'))
            ->groupBy('kategori')
            ->get()
            ->map(function ($item) {
                return [
                    'kategori' => $item->kategori ?? 'Tidak ada',
                    'jumlah' => $item->jumlah,
                ];
            });

        // Monthly Damage Trend (Line Chart) - last 7 months
        $monthlyTrend = DB::table('pengembalian')
            ->whereIn('kondisi_alat', ['Rusak Ringan', 'Rusak Berat', 'Hilang'])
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
        $this->applyDateFilter($query, $request);
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }
        return $query->latest()->get();
    }

    private function getPengembalianData(Request $request)
    {
        $query = Pengembalian::with(['peminjaman.user', 'peminjaman.sarpras', 'petugas']);
        $this->applyDateFilter($query, $request, 'tgl_pengembalian');
        if ($request->filled('kondisi')) {
            $query->where('kondisi_alat', $request->kondisi);
        }
        return $query->latest('tgl_pengembalian')->get();
    }

    private function getKondisiBarangData(Request $request)
    {
        $query = Sarpras::with(['lokasi', 'category']);
        if ($request->filled('kondisi')) {
            $query->where('kondisi_saat_ini', $request->kondisi);
        }
        return $query->get();
    }

    private function getPengaduanData(Request $request)
    {
        $query = Pengaduan::with(['user', 'petugas']);
        $this->applyDateFilter($query, $request);
        if ($request->filled('status')) {
            $query->byStatus($request->status);
        }
        return $query->latest()->get();
    }
}
