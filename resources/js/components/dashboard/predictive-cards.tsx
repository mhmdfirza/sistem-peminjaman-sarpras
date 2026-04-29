import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import type {
    DemandForecastItem,
    FailurePrediction,
    MaintenanceRecommendation,
} from '@/lib/mock-analytics-data';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

/**
 * Props for FailureRateCard.
 */
interface FailureRateCardProps {
    /** Array of assets with predicted failure risk and damage history */
    data: FailurePrediction[];
}

/**
 * Displays a table of assets ranked by predicted failure risk.
 *
 * Risk levels ('High', 'Medium', 'Low') are mapped to visually distinct badge colors
 * (red / yellow / green) for instant visual triage. Only the top 5 items are shown
 * (`data.slice(0, 5)`) to keep the card compact on the dashboard.
 *
 * This data is produced by the backend damage-frequency algorithm in `LaporanController`.
 */
export function FailureRateCard({ data }: FailureRateCardProps) {
    const getRiskBadgeVariant = (risk: string) => {
        switch (risk) {
            case 'High':
                return 'destructive';
            case 'Medium':
                return 'default';
            case 'Low':
                return 'secondary';
            default:
                return 'default';
        }
    };

    const getRiskBadgeColor = (risk: string) => {
        switch (risk) {
            case 'High':
                return 'bg-red-100 text-red-700 hover:bg-red-100';
            case 'Medium':
                return 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100';
            case 'Low':
                return 'bg-green-100 text-green-700 hover:bg-green-100';
            default:
                return '';
        }
    };

    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="text-base">Prediksi Risiko Kerusakan</CardTitle>
                <CardDescription>Alat dengan risiko failure tinggi</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[200px]">Nama Alat</TableHead>
                                <TableHead>Lokasi</TableHead>
                                <TableHead className="text-center">Riwayat</TableHead>
                                <TableHead className="text-center">Risiko</TableHead>
                                <TableHead className="text-right">Est. Hari</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {data.slice(0, 5).map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.nama_alat}</TableCell>
                                    <TableCell className="text-sm text-muted-foreground">
                                        {item.lokasi}
                                    </TableCell>
                                    <TableCell className="text-center">
                                        {item.riwayat_kerusakan}x
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <Badge className={getRiskBadgeColor(item.risk_level)}>
                                            {item.risk_level}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right font-mono text-sm">
                                        {item.estimasi_hari} hari
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}

/**
 * Props for MaintenanceScheduleCard.
 */
interface MaintenanceScheduleCardProps {
    /** List of preventive maintenance recommendations with suggested dates and reasons */
    data: MaintenanceRecommendation[];
}

/**
 * Displays a table of preventive maintenance recommendations.
 *
 * Dates (`tanggal_disarankan`) are formatted to a human-friendly Indonesian locale
 * using `date-fns` (e.g., '15 Mar 2024'). This is the counterpart of the
 * `LaporanController` recommendation engine's 'Maintenance Rutin' suggestion type.
 */
export function MaintenanceScheduleCard({ data }: MaintenanceScheduleCardProps) {
    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="text-base">Jadwal Maintenance</CardTitle>
                <CardDescription>Rekomendasi maintenance preventif</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nama Alat</TableHead>
                                <TableHead>Tanggal</TableHead>
                                <TableHead>Alasan</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {data.map((item) => (
                                <TableRow key={item.id}>
                                    <TableCell className="font-medium">{item.nama_alat}</TableCell>
                                    <TableCell className="font-mono text-sm">
                                        {format(new Date(item.tanggal_disarankan), 'dd MMM yyyy', {
                                            locale: id,
                                        })}
                                    </TableCell>
                                    <TableCell className="text-sm text-muted-foreground">
                                        {item.alasan}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}

/**
 * Props for DemandForecastCard.
 */
interface DemandForecastCardProps {
    /** Monthly demand forecast data for the next N months */
    data: DemandForecastItem[];
}

/**
 * Renders an area chart visualising the predicted borrowing demand for upcoming months.
 *
 * Uses a gradient fill (purple, via `linearGradient` SVG definition) to visually
 * convey that these are forecast/predicted values rather than historical facts.
 * The gradient ID (`colorPrediksi`) must remain unique within the page's SVG context.
 */
export function DemandForecastCard({ data }: DemandForecastCardProps) {
    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="text-base">Prediksi Peminjaman</CardTitle>
                <CardDescription>Forecast demand 5 bulan ke depan</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={data}
                            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                        >
                            <defs>
                                <linearGradient id="colorPrediksi" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis
                                dataKey="bulan"
                                stroke="#94a3b8"
                                fontSize={11}
                                tickLine={false}
                                axisLine={false}
                            />
                            <YAxis
                                stroke="#94a3b8"
                                fontSize={11}
                                tickLine={false}
                                axisLine={false}
                            />
                            <Tooltip
                                formatter={(value: number) => [`${value} peminjaman`, 'Prediksi']}
                                contentStyle={{
                                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px',
                                    padding: '8px 12px',
                                }}
                            />
                            <Area
                                type="monotone"
                                dataKey="prediksi"
                                stroke="#8b5cf6"
                                strokeWidth={2}
                                fillOpacity={1}
                                fill="url(#colorPrediksi)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
