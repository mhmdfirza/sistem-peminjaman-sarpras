<?php

namespace App\Services;

use App\Models\Peminjaman;
use App\Models\Sarpras;
use Carbon\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

/*
|--------------------------------------------------------------------------
| Availability Checking Service
|--------------------------------------------------------------------------
| This service is responsible for the core business logic of inventory
| management. It prevents "double booking" by calculating actual item
| availability against overlapping loan requests on a day-by-day basis.
*/
class AvailabilityService
{
    /**
     * Core validation algorithm to prevent over-allocation of assets.
     * 
     * It checks if the requested quantity can be fulfilled throughout the
     * entire requested duration, considering all other active, pending, or 
     * approved overlapping loans.
     * 
     * @param int $sarprasId
     * @param string $startDate (Y-m-d)
     * @param string $endDate (Y-m-d)
     * @param int $quantity
     * @param int|null $excludePeminjamanId ID to exclude (useful during loan updates)
     * @return bool|string True if available, or error message string if not.
     */
    public function checkAvailability($sarprasId, $startDate, $endDate, $quantity, $excludePeminjamanId = null)
    {
        $sarpras = Sarpras::findOrFail($sarprasId);
        $start = Carbon::parse($startDate)->startOfDay();
        $end = Carbon::parse($endDate)->endOfDay();

        // 1. Calculate Real Total Capacity from Physical Units
        // Only count units that are NOT inactive or disposed
        $totalOwned = \App\Models\SarprasUnit::where('sarpras_id', $sarprasId)
            ->where('status', '!=', 'inactive')
            ->count();

        // 2. Find overlapping loans in the requested period
        // We only care about loans that haven't been completed/rejected/canceled.
        $overlappingLoans = Peminjaman::where('sarpras_id', $sarprasId)
            ->whereIn('status', [
                'pending',
                'disetujui',
                'sedang_dipinjam',
                'terlambat'
            ])
            ->where(function ($query) use ($start, $end) {
                // Overlap formula: (Loan Start <= Requested End) AND (Loan End >= Requested Start)
                // This ensures we catch any loan that intersects with the requested time frame.
                $query->whereDate('tgl_pinjam', '<=', $end)
                    ->whereDate('tgl_kembali', '>=', $start);
            });

        if ($excludePeminjamanId) {
            $overlappingLoans->where('id', '!=', $excludePeminjamanId);
        }

        $overlappingLoans = $overlappingLoans->get();

        // 3. Granular Day-by-Day Check
        // To be completely accurate with multiple overlapping loans of varying quantities,
        // we must iterate through each requested day and sum the active loan quantities.
        $maxUsage = 0;
        $currentDate = $start->copy();

        while ($currentDate->lte($end)) {
            $dailyUsage = 0;

            foreach ($overlappingLoans as $loan) {
                $loanStart = Carbon::parse($loan->tgl_pinjam)->startOfDay();
                $loanEnd = Carbon::parse($loan->tgl_kembali)->endOfDay();

                // If this loan is active on the current iterated date, add its quantity
                if ($currentDate->between($loanStart, $loanEnd)) {
                    $dailyUsage += $loan->jumlah;
                }
            }

            // Track the peak usage during the entire requested period
            if ($dailyUsage > $maxUsage) {
                $maxUsage = $dailyUsage;
            }

            $currentDate->addDay();
        }

        // 4. Final Validation
        if (($maxUsage + $quantity) > $totalOwned) {
            return "Barang tidak tersedia pada rentang tanggal yang dipilih. (Stok Total: $totalOwned, Tertinggi Terpakai: $maxUsage, Sisa Tersedia: " . ($totalOwned - $maxUsage) . ")";
        }

        return true;
    }

    /**
     * Get list of dates where the item is fully booked (unavailable).
     * 
     * This is typically used by the frontend date picker to disable dates
     * where the inventory is completely depleted, guiding users to select
     * valid dates only.
     * 
     * @param int $sarprasId
     * @param int $startMonth
     * @param int $year
     * @return array Array of formatted date strings ('Y-m-d')
     */
    public function getUnavailableDates($sarprasId, $startMonth, $year)
    {
        $sarpras = Sarpras::findOrFail($sarprasId);

        // Calculate Total Capacity
        $totalOwned = \App\Models\SarprasUnit::where('sarpras_id', $sarprasId)
            ->where('status', '!=', 'inactive')
            ->count();

        // Define range (e.g., 2 months from startMonth)
        $start = Carbon::createFromDate($year, $startMonth, 1)->startOfMonth();
        $end = $start->copy()->addMonths(2)->endOfMonth();

        $loans = Peminjaman::where('sarpras_id', $sarprasId)
            ->whereIn('status', [
                'pending',
                'disetujui',
                'sedang_dipinjam',
                'terlambat'
            ])
            ->whereDate('tgl_pinjam', '<=', $end)
            ->whereDate('tgl_kembali', '>=', $start)
            ->get();

        $unavailableDates = [];
        $currentDate = $start->copy();

        while ($currentDate->lte($end)) {
            $dailyUsage = 0;
            foreach ($loans as $loan) {
                $loanStart = Carbon::parse($loan->tgl_pinjam)->startOfDay();
                $loanEnd = Carbon::parse($loan->tgl_kembali)->endOfDay();

                if ($currentDate->between($loanStart, $loanEnd)) {
                    $dailyUsage += $loan->jumlah;
                }
            }

            if ($dailyUsage >= $totalOwned) {
                $unavailableDates[] = $currentDate->format('Y-m-d');
            }

            $currentDate->addDay();
        }

        return $unavailableDates;
    }
}
