import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, AlertTriangle, Calendar } from 'lucide-react';
import { differenceInSeconds, parseISO, format } from 'date-fns';
import { id } from 'date-fns/locale';

/**
 * Props for the CountdownCard component.
 */
interface CountdownCardProps {
    /** ISO date string from backend (e.g., 'YYYY-MM-DD' or 'YYYY-MM-DD HH:mm:ss') */
    targetDate: string;
    /** Display name of the borrowed item */
    itemName: string;
    /** Optional brand/model of the item */
    itemMerk?: string;
}

/**
 * A live countdown timer card that displays the remaining time until a loan's return deadline.
 *
 * Key implementation notes:
 * - Uses a 1-second `setInterval` to update the countdown in real-time.
 * - **Date Normalization**: If `targetDate` is a date-only string (length 10, e.g., '2024-03-15'),
 *   the component sets the target time to 23:59:59 of that day to give the user the full day.
 * - Renders nothing (`null`) when the component mounts (before the first tick) or when the
 *   deadline has already passed. The parent dashboard shows a separate 'Overdue' alert for expired loans.
 * - The interval is properly cleaned up via the `useEffect` return function to prevent memory leaks.
 */
export default function CountdownCard({ targetDate, itemName, itemMerk }: CountdownCardProps) {
    const [timeLeft, setTimeLeft] = useState<{
        days: number;
        hours: number;
        minutes: number;
        seconds: number;
        isExpired: boolean;
    } | null>(null);

    useEffect(() => {
        const calculateTimeLeft = () => {
            const now = new Date();
            const target = parseISO(targetDate);
            // Assuming targetDate is just a date string like '2024-02-15', we might want to count down to end of day (23:59:59)
            // Or if it includes time, use it as is.
            // If it's a date only, let's treat it as 23:59:59 of that day.
            // However, usually API returns 'YYYY-MM-DD' or 'YYYY-MM-DD HH:mm:ss'.
            // Let's inspect the data format in UserDashboard if possible, but safely assume standard ISO.

            // If the string length is 10 (YYYY-MM-DD), set time to end of day.
            if (targetDate.length === 10) {
                target.setHours(23, 59, 59, 999);
            }

            const diff = differenceInSeconds(target, now);

            if (diff <= 0) {
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true });
                return;
            }

            const days = Math.floor(diff / (3600 * 24));
            const hours = Math.floor((diff % (3600 * 24)) / 3600);
            const minutes = Math.floor((diff % 3600) / 60);
            const seconds = Math.floor(diff % 60);

            setTimeLeft({ days, hours, minutes, seconds, isExpired: false });
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);

        return () => clearInterval(timer);
    }, [targetDate]);

    if (!timeLeft) return null;

    if (timeLeft.isExpired) return null; // Or show specific "Expired" state if desired, but Dashboard has Overdue Alert.

    return (
        <Card className="border-blue-500 bg-linear-to-br from-blue-50 to-white dark:from-blue-950/20 dark:to-slate-900 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-3 opacity-10">
                <Clock className="w-24 h-24 text-blue-600" />
            </div>

            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-400 text-lg">
                    <Clock className="w-5 h-5" />
                    Pengingat Pengembalian
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Barang yang harus dikembalikan:</p>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 truncate" title={itemName}>
                            {itemName}
                        </h3>
                        {itemMerk && <p className="text-sm text-slate-600 dark:text-slate-400">{itemMerk}</p>}
                    </div>

                    <div className="grid grid-cols-4 gap-2 text-center">
                        <div className="bg-white dark:bg-slate-800 rounded-lg p-2 shadow-sm border border-blue-100 dark:border-slate-700">
                            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{timeLeft.days}</div>
                            <div className="text-[10px] uppercase font-bold text-slate-500">Hari</div>
                        </div>
                        <div className="bg-white dark:bg-slate-800 rounded-lg p-2 shadow-sm border border-blue-100 dark:border-slate-700">
                            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{timeLeft.hours}</div>
                            <div className="text-[10px] uppercase font-bold text-slate-500">Jam</div>
                        </div>
                        <div className="bg-white dark:bg-slate-800 rounded-lg p-2 shadow-sm border border-blue-100 dark:border-slate-700">
                            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{timeLeft.minutes}</div>
                            <div className="text-[10px] uppercase font-bold text-slate-500">Menit</div>
                        </div>
                        <div className="bg-white dark:bg-slate-800 rounded-lg p-2 shadow-sm border border-blue-100 dark:border-slate-700">
                            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{timeLeft.seconds}</div>
                            <div className="text-[10px] uppercase font-bold text-slate-500">Detik</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-500 bg-white/50 dark:bg-slate-800/50 p-2 rounded border border-blue-100/50 dark:border-slate-700">
                        <Calendar className="w-3 h-3" />
                        <span>
                            Jatuh tempo: {format(parseISO(targetDate), "EEEE, d MMMM yyyy", { locale: id })}
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
