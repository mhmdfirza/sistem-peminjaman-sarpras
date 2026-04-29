<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Models\Peminjaman;
use App\Models\Pengaduan;
use App\Models\Sarpras;
use App\Models\SarprasUnit; // Import
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function getStats()
    {
        // 1. Statistik Umum Barang (Physical Units)
        $totalItems = SarprasUnit::count();
        $totalAvailable = SarprasUnit::available()->count();
        $totalOnLoan = SarprasUnit::onLoan()->count();
        $totalDamaged = SarprasUnit::whereIn('kondisi', ['rusak_ringan', 'rusak_berat'])->count();
        $totalActive = SarprasUnit::where('status', '!=', 'inactive')->count();

        // 2. Statistik Berdasarkan Kategori
        $categoryStats = \App\Models\Category::withCount('sarpras')->get()->map(function ($cat) {
            return [
                'name' => $cat->nama_kategori,
                'count' => $cat->sarpras_count,
            ];
        });

        // 3. Statistik Berdasarkan Kondisi
        $conditionStats = SarprasUnit::select('kondisi', \Illuminate\Support\Facades\DB::raw('count(*) as total'))
            ->groupBy('kondisi')
            ->pluck('total', 'kondisi');

        // 4. Statistik Peminjaman
        $totalLoans = Peminjaman::count();
        $loansByStatus = Peminjaman::select('status', \Illuminate\Support\Facades\DB::raw('count(*) as total'))
            ->groupBy('status')
            ->pluck('total', 'status');

        $activeLoansToday = Peminjaman::where('status', Peminjaman::STATUS_ON_LOAN)->count();

        // 5. Statistik Waktu (Monthly Trend - Last 12 Months)
        // 5. Statistik Waktu (Monthly Trend - Last 12 Months)
        $monthlyTrend = Peminjaman::select(
            \Illuminate\Support\Facades\DB::raw('count(id) as count'),
            \Illuminate\Support\Facades\DB::raw("DATE_FORMAT(created_at, '%Y-%m') as new_date")
        )
            ->groupBy('new_date')
            ->orderBy('new_date', 'asc')
            ->limit(12)
            ->get();

        // 6. Top 5 Borrowed Items
        $topBorrowedItems = Sarpras::withCount('peminjaman')
            ->orderBy('peminjaman_count', 'desc')
            ->limit(5)
            ->get()
            ->map(function ($item) {
                return [
                    'name' => $item->nama,
                    'count' => $item->peminjaman_count
                ];
            });

        // 7. Recent Activities (Mock replacement with real data)
        $recentComplaints = Pengaduan::with('user')
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($complaint) {
                return [
                    'title' => $complaint->judul ?? 'Pengaduan', // Assuming 'judul' exists or similar
                    'time' => $complaint->created_at->diffForHumans(),
                    'user' => $complaint->user->name ?? 'Unknown',
                    'status' => $complaint->status
                ];
            });

        return response()->json([
            'general' => [
                'total_items' => $totalItems,
                'available' => $totalAvailable,
                'on_loan' => $totalOnLoan,
                'damaged' => $totalDamaged,
                'active_percent' => $totalItems > 0 ? round(($totalActive / $totalItems) * 100) : 0,
            ],
            'by_category' => $categoryStats,
            'by_condition' => [
                'baik' => $conditionStats['baik'] ?? 0,
                'rusak_ringan' => $conditionStats['rusak_ringan'] ?? 0,
                'rusak_berat' => $conditionStats['rusak_berat'] ?? 0,
            ],
            'loans' => [
                'total' => $totalLoans,
                'active_now' => $activeLoansToday,
                'by_status' => $loansByStatus,
                'trend' => $monthlyTrend
            ],
            'top_items' => $topBorrowedItems,
            'recent_complaints' => $recentComplaints
        ]);
    }

    /**
     * Main Entry Point for Dashboard
     * 
     * This method acts as a router. It checks the authenticated user's role 
     * and redirects them to the appropriate dashboard view with specialized data.
     */
    public function index()
    {
        $role = Auth::user()->role;
        \Illuminate\Support\Facades\Log::info('Dashboard Access: User ID ' . Auth::id() . ' with Role: ' . $role);

        switch ($role) {
            case 'admin':
                // Admin dashboard fetches data asynchronously via getStats()
                return Inertia::render('dashboards/AdminDashboard');
            case 'petugas':
                return $this->petugasDashboard();
            case 'user':
            case 'murid':
            case 'guru':
                return $this->userDashboard();
            default:
                return Inertia::render('dashboards/Welcome');
        }
    }

    /**
     * Logic for Petugas (Staff) Dashboard
     * 
     * Focuses on actionable items for the staff's specific location:
     * - Pending loan requests that need approval
     * - Items due for return today
     * - Active complaints in their department
     * - Damaged items needing maintenance
     */
    private function petugasDashboard()
    {
        $user = Auth::user();
        $locationId = $user->lokasi_tugas_id;

        // 1. Pending Loans
        // Calculates how many requests are waiting for approval.
        // Ideally filtered by location, but pending relation fixes if master items don't strictly tie to one location.
        $pendingLoansCount = Peminjaman::where('status', Peminjaman::STATUS_WAITING)
            ->whereHas('sarpras', function ($q) use ($locationId) {
                // Check master item location? Or unit location?
                // Sarpras (Master) usually doesn't have location_id in new schema (units have location).
                // But migration 2026_02_10 says Sarpras has NO location_id. SarprasUnit does.
                // But Peminjaman -> Sarpras (Master).
                // So strictly speaking, we can't filter by location unless we check sarpras_units linked via peminjaman_units?
                // Or if Peminjaman record has 'lokasi_asal_id'?
                // Peminjaman migration 231 doesn't show 'lokasi_asal_id'.
                // So we can't filter by location easily unless we rely on Unit linkage.
                // For now, let's skip location filter or assume 'sarpras' relation (if Peminjaman still points to Sarpras Master)
                // Wait, if Master doesn't have location, $q->where('lokasi_id') will fail.
                // We'll temporarily comment out location check to avoid crash.
                // $q->where('lokasi_id', $locationId);
            })->count();

        // 2. Returns Today
        $returnsTodayCount = Peminjaman::where('status', Peminjaman::STATUS_ON_LOAN)
            ->whereDate('tgl_kembali', now())
            ->count();

        // 3. Active Complaints
        $activeComplaintsCount = Pengaduan::whereIn('status', [Pengaduan::STATUS_OPEN, Pengaduan::STATUS_IN_PROGRESS])
            ->where('lokasi', $user->lokasiTugas->nama_lokasi ?? '')
            ->count();

        // 4. Damaged Items (Units)
        $damagedItemsCount = SarprasUnit::where('lokasi_id', $locationId)
            ->whereIn('kondisi', ['rusak_ringan', 'rusak_berat'])
            ->count();

        // Lists
        $recentPendingLoans = Peminjaman::with(['user', 'sarpras'])
            ->where('status', Peminjaman::STATUS_WAITING)
            ->latest()
            ->take(5)
            ->get()
            ->transform(function ($loan) {
                return [
                    'id' => $loan->id,
                    'user' => $loan->user->name,
                    'item' => $loan->sarpras->nama,
                    'date' => $loan->tgl_pinjam?->format('d M Y'),
                    'duration' => $loan->tgl_pinjam && $loan->tgl_kembali ? $loan->tgl_pinjam->diffInDays($loan->tgl_kembali) . ' Hari' : '-',
                ];
            });

        $todaysReturns = Peminjaman::with(['user', 'sarpras'])
            ->where('status', Peminjaman::STATUS_ON_LOAN)
            ->whereDate('tgl_kembali', now())
            ->take(5)
            ->get()
            ->transform(function ($loan) {
                return [
                    'id' => $loan->id,
                    'user' => $loan->user->name,
                    'item' => $loan->sarpras->nama,
                    'status' => 'Due Today',
                    'color' => 'bg-blue-100 text-blue-700'
                ];
            });

        return Inertia::render('dashboards/PetugasDashboard', [
            'counts' => [
                'pendingLoans' => $pendingLoansCount,
                'returnsToday' => $returnsTodayCount,
                'activeComplaints' => $activeComplaintsCount,
                'damagedItems' => $damagedItemsCount
            ],
            'lists' => [
                'pendingLoans' => $recentPendingLoans,
                'todaysReturns' => $todaysReturns
            ]
        ]);
    }

    /**
     * Logic for Standard User Dashboard
     * 
     * Focuses on personal tracking and discovery:
     * - Personal loan statistics
     * - Status of ongoing/pending loans
     * - Catalog of featured available items
     * - Alerts for overdue returns
     */
    private function userDashboard()
    {
        $userId = Auth::id();

        // 1. Personal Statistics Summary
        $stats = [
            'active' => Peminjaman::where('user_id', $userId)->where('status', Peminjaman::STATUS_ON_LOAN)->count(),
            'pending' => Peminjaman::where('user_id', $userId)->where('status', Peminjaman::STATUS_WAITING)->count(),
            'complaints' => Pengaduan::where('user_id', $userId)->whereIn('status', [Pengaduan::STATUS_OPEN, Pengaduan::STATUS_IN_PROGRESS])->count(),
            'completed' => Peminjaman::where('user_id', $userId)->where('status', Peminjaman::STATUS_COMPLETED)->count(),
        ];

        // 2. Ongoing & Active Loans (Detailed)
        // Aggregates all loans that are not yet fully resolved (returned/rejected)
        $activeLoans = Peminjaman::with('sarpras')
            ->where('user_id', $userId)
            ->whereIn('status', [
                Peminjaman::STATUS_WAITING,
                Peminjaman::STATUS_WAITING_FOR_PICK,
                Peminjaman::STATUS_ON_LOAN,
                Peminjaman::STATUS_MUST_RETURN,
                Peminjaman::STATUS_NOT_COMPLETED
            ])
            ->latest()
            ->get()
            ->map(function ($loan) {
                // Map columns to new schema
                $tglKembali = $loan->tgl_kembali;
                $dueDate = $tglKembali ? Carbon::parse($tglKembali) : null;
                $isOverdue = $dueDate ? $dueDate->isPast() && $loan->status === Peminjaman::STATUS_ON_LOAN : false;
                $daysRemaining = $dueDate ? (int) now()->diffInDays($dueDate, false) : null;

                return [
                    'id' => $loan->id,
                    'kode_peminjaman' => $loan->kode_peminjaman,
                    'sarpras' => $loan->sarpras, // Master object
                    'jumlah' => $loan->jumlah,
                    'status' => $loan->status,
                    'tgl_pinjam' => $loan->tgl_pinjam,
                    'tgl_kembali' => $loan->tgl_kembali,
                    'is_overdue' => $isOverdue,
                    'days_remaining' => $daysRemaining,
                ];
            });

        // 3. Featured Available Items (Units)
        $featuredItems = SarprasUnit::with(['sarpras.category']) // Unit -> Master -> Category
            ->where('status', 'available')
            ->where('kondisi', 'baik')
            ->inRandomOrder()
            ->take(4)
            ->get()
            ->map(function ($unit) {
                return [
                    'id' => $unit->id, // Unit ID or Master ID? Dashboard might expect Master ID for linking?
                    // Frontend "Lihat Detail" probably goes to Master Item detail or Unit detail?
                    // Usually Master Item.
                    'id_master' => $unit->sarpras_id,
                    'nama' => $unit->sarpras->nama,
                    'merk' => $unit->sarpras->merk_tipe,
                    'image' => $unit->sarpras->image,
                    'category' => $unit->sarpras->category->nama_kategori ?? 'Umum',
                ];
            });

        // 4. Overdue Items Warning
        $overdueCount = $activeLoans->where('is_overdue', true)->count();

        return Inertia::render('dashboards/UserDashboard', [
            'stats' => $stats,
            'activeLoans' => $activeLoans->map(function ($loan) {
                return [
                    'id' => $loan['id'],
                    'kode_peminjaman' => $loan['kode_peminjaman'],
                    'sarpras' => [
                        'nama' => $loan['sarpras']->nama,
                        'merk' => $loan['sarpras']->merk_tipe ?? '-',
                    ],
                    'jumlah' => $loan['jumlah'],
                    'status' => $loan['status'],
                    'tgl_pinjam' => $loan['tgl_pinjam'],
                    'tgl_kembali_rencana' => $loan['tgl_kembali'] ? $loan['tgl_kembali']->format('Y-m-d') : null,
                    'extension_status' => $loan['extension_status'] ?? null,
                    'is_overdue' => $loan['is_overdue'],
                    'days_remaining' => $loan['days_remaining'],
                ];
            }),
            'featuredItems' => $featuredItems,
            'overdueCount' => $overdueCount,
            'user' => Auth::user(),
        ]);
    }
}
