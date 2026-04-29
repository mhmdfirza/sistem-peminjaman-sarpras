<?php

namespace App\Http\Controllers;

use App\Models\Peminjaman;
use App\Models\QrCode;
use App\Models\Sarpras;
use App\Models\SarprasUnit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;

class QrCodeController extends Controller
{
    /**
     * Show the scanner page for Petugas/Admin
     */
    public function scanPage()
    {
        return Inertia::render('Scan/Scanner');
    }

    /**
     * Generate a QR Code token
     */
    public function generate(Request $request)
    {
        $request->validate([
            'reference_type' => 'required|string|in:sarpras,peminjaman,sarpras_unit',
            'reference_id' => 'required|integer',
            'qr_type' => 'required|string|in:static,pickup,return',
        ]);

        // Check if active QR exists
        $existing = QrCode::where('reference_type', $request->reference_type)
            ->where('reference_id', $request->reference_id)
            ->where('qr_type', $request->qr_type)
            ->where('is_active', true)
            ->first();

        if ($existing) {
            return response()->json([
                'token' => $existing->token,
                'qr_code_url' => route('qr.show', $existing->token)
            ]);
        }

        // Create new QR
        $qr = QrCode::create([
            'reference_type' => $request->reference_type,
            'reference_id' => $request->reference_id,
            'qr_type' => $request->qr_type,
            'token' => Str::random(32),
            'is_active' => true,
            // static QRs don't expire, dynamic ones might (e.g. 24 hours) or valid until used
            'expires_at' => in_array($request->qr_type, ['static', 'sarpras_unit']) ? null : now()->addHours(24),
        ]);

        return response()->json([
            'token' => $qr->token,
            'qr_code_url' => route('qr.show', $qr->token)
        ]);
    }

    /**
     * Show the QR Code image (or data for frontend to render)
     */
    public function show($token)
    {
        $qr = QrCode::where('token', $token)->firstOrFail();

        // access check?
        // simple view that renders the QR code using a JS library or returning the token string
        return Inertia::render('Qr/Show', [
            'token' => $qr->token,
            'type' => $qr->qr_type,
            'reference_id' => $qr->reference_id, // minimal info
        ]);
    }

    /**
     * Validate a scanned token and perform action
     * 
     * This is the core engine for the scanner feature. It receives a raw token,
     * verifies its integrity/expiration, and then routes the user to the correct
     * action (view item, pickup loan, return loan) based on the QR's embedded type.
     */
    public function validateToken(Request $request)
    {
        $request->validate(['token' => 'required|string']);

        $qr = QrCode::where('token', $request->token)->first();

        // --- 1. Base Security & Integrity Checks ---
        if (!$qr) {
            Log::warning('QR Validation Failed: Token not found', ['token' => $request->token]);
            return response()->json(['success' => false, 'message' => 'QR Code tidak valid.'], 404);
        }

        // Prevent reuse of single-use QRs or retired QRs
        if (!$qr->is_active) {
            Log::warning('QR Validation Failed: Inactive QR', ['token' => $request->token, 'qr_id' => $qr->id]);
            return response()->json(['success' => false, 'message' => 'QR Code sudah tidak aktif / sudah digunakan.'], 400);
        }

        // Time-based security: check if dynamic QR has expired (e.g., after 24h)
        if ($qr->expires_at && now()->isAfter($qr->expires_at)) {
            Log::warning('QR Validation Failed: Expired QR', ['token' => $request->token, 'expires_at' => $qr->expires_at]);
            return response()->json(['success' => false, 'message' => 'QR Code sudah kadaluarsa.'], 400);
        }

        // --- 2. Action Routing Logic ---
        // Determine what happens next based on the QR Code type
        switch ($qr->qr_type) {
            case 'static':
                // It's a Sarpras item or Unit
                if ($qr->reference_type === 'sarpras') {
                    $item = Sarpras::find($qr->reference_id);
                    if (!$item) {
                        Log::warning('QR Validation Failed: Sarpras not found', ['id' => $qr->reference_id]);
                        return response()->json(['success' => false, 'message' => 'Data barang tidak ditemukan.'], 404);
                    }
                    return response()->json([
                        'success' => true,
                        'type' => 'sarpras',
                        'data' => $item,
                        'message' => 'Barang ditemukan: ' . ($item ? $item->nama : 'Unknown')
                    ]);
                }

                if ($qr->reference_type === 'sarpras_unit') {
                    $unit = SarprasUnit::with('sarpras', 'lokasi')->find($qr->reference_id);
                    if (!$unit) {
                        Log::warning('QR Validation Failed: SarprasUnit not found', ['id' => $qr->reference_id]);
                        return response()->json(['success' => false, 'message' => 'Data unit tidak ditemukan.'], 404);
                    }
                    return response()->json([
                        'success' => true,
                        'type' => 'sarpras_unit',
                        'data' => $unit,
                        'message' => 'Unit ditemukan: ' . ($unit ? $unit->kode_inventaris . ' (' . $unit->sarpras->nama . ')' : 'Unknown')
                    ]);
                }

                Log::warning('QR Validation Failed: Invalid static reference type', ['type' => $qr->reference_type]);
                return response()->json(['success' => false, 'message' => 'Tipe referensi tidak valid.'], 400);

            case 'pickup':
                // Peminjaman Pickup
                // Validates that the user is scanning a QR to take the physical item
                $peminjaman = $qr->reference;
                if (!$peminjaman || !($peminjaman instanceof Peminjaman)) {
                    Log::warning('QR Validation Failed: Peminjaman pickup not found', ['id' => $qr->reference_id]);
                    return response()->json(['success' => false, 'message' => 'Data peminjaman tidak ditemukan.'], 404);
                }

                // Security check: Only approved loans can be picked up
                if (!in_array($peminjaman->status, [Peminjaman::STATUS_APPROVED, Peminjaman::STATUS_WAITING_FOR_PICK])) {
                    Log::warning('QR Validation Failed: Invalid pickup status', ['id' => $peminjaman->id, 'status' => $peminjaman->status]);
                    return response()->json(['success' => false, 'message' => 'Status peminjaman tidak valid untuk pengambilan. (Status: ' . $peminjaman->status . ')'], 400);
                }

                return response()->json([
                    'success' => true,
                    'type' => 'pickup',
                    'data' => $peminjaman,
                    'message' => 'Validasi Pengambilan Berhasil. Mengalihkan ke form checklist...',
                    'redirect_url' => route('peminjaman.scan-pickup', $peminjaman->id)
                ]);

            case 'return':
                // Peminjaman Return
                // Validates that the user is scanning a QR to give back the item
                $peminjaman = $qr->reference;
                if (!$peminjaman || !($peminjaman instanceof Peminjaman)) {
                    Log::warning('QR Validation Failed: Peminjaman return not found', ['id' => $qr->reference_id]);
                    return response()->json(['success' => false, 'message' => 'Data peminjaman tidak ditemukan.'], 404);
                }

                // Security check: Items can only be returned if they are currently marked as borrowed out
                if (!in_array($peminjaman->status, [Peminjaman::STATUS_ON_LOAN, Peminjaman::STATUS_MUST_RETURN, Peminjaman::STATUS_PARTIAL_RETURN, Peminjaman::STATUS_DIPINJAM])) {
                    Log::warning('QR Validation Failed: Invalid return status', ['id' => $peminjaman->id, 'status' => $peminjaman->status]);
                    return response()->json(['success' => false, 'message' => 'Status peminjaman tidak valid untuk pengembalian. (Status: ' . $peminjaman->status . ')'], 400);
                }

                // Requirement 7: Secure return form access
                // Stores a session flag so the user can access the actual return form URL
                // This prevents users from bypassing the scanner by manually typing the return URL
                $request->session()->put('qr_verified_return_' . $peminjaman->kode_peminjaman, true);

                return response()->json([
                    'success' => true,
                    'type' => 'return',
                    'data' => $peminjaman,
                    'message' => 'Validasi Pengembalian Berhasil. Mengalihkan ke form checklist...',
                    'redirect_url' => route('pengembalian.checklist', ['code' => $peminjaman->kode_peminjaman])
                ]);

            default:
                Log::warning('QR Validation Failed: Unknown QR Type', ['type' => $qr->qr_type]);
                return response()->json(['success' => false, 'message' => 'Tipe QR tidak dikenali.'], 400);
        }
    }
}
