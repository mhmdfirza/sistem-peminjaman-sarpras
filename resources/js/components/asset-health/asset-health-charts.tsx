import {
    Bar,
    BarChart,
    Cell,
    Legend,
    Line,
    LineChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    Label
} from 'recharts';
import type {
    ConditionDistribution,
    DamageByCategoryData,
    MonthlyDamageTrend,
} from '@/lib/mock-asset-health-data';

/**
 * Props for ConditionPieChart.
 */
interface ConditionPieChartProps {
    /** Asset condition distribution from the asset-health analytics query */
    data: ConditionDistribution[];
}

/**
 * Pie chart displaying the current physical condition distribution of all assets.
 * Similar to `AssetHealthPieChart` in the main analytics file but uses a slightly
 * larger outer radius and different data source (asset-health module vs admin dashboard).
 */
export function ConditionPieChart({ data }: ConditionPieChartProps) {
    const RADIAN = Math.PI / 180;
    const renderCustomizedLabel = ({
        cx,
        cy,
        midAngle,
        innerRadius,
        outerRadius,
        percent,
    }: any) => {
        const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
        const x = cx + radius * Math.cos(-midAngle * RADIAN);
        const y = cy + radius * Math.sin(-midAngle * RADIAN);

        return (
            <text
                x={x}
                y={y}
                fill="white"
                textAnchor={x > cx ? 'start' : 'end'}
                dominantBaseline="central"
                className="text-xs font-semibold"
            >
                {`${(percent * 100).toFixed(0)}%`}
            </text>
        );
    };

    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={renderCustomizedLabel}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value: any) => [`${value} item`, 'Jumlah']}
                        contentStyle={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            padding: '8px 12px',
                        }}
                    />
                    <Legend
                        verticalAlign="bottom"
                        height={36}
                        iconType="circle"
                        formatter={(value) => (
                            <span className="text-sm text-slate-700">{value}</span>
                        )}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}

/**
 * Props for DamageByCategoryChart.
 */
interface DamageByCategoryChartProps {
    /** Damage count aggregated per sarpras category */
    data: DamageByCategoryData[];
}

/**
 * Vertical bar chart showing the number of damage incidents grouped by asset category.
 * Useful for identifying which category of assets is most prone to damage,
 * informing procurement and maintenance prioritisation decisions.
 */
export function DamageByCategoryChart({ data }: DamageByCategoryChartProps) {
    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <XAxis
                        dataKey="kategori"
                        stroke="#94a3b8"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        stroke="#94a3b8"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <Tooltip
                        formatter={(value: any) => [`${value} item`, 'Rusak']}
                        contentStyle={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            padding: '8px 12px',
                        }}
                    />
                    <Bar dataKey="jumlah" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

/**
 * Props for MonthlyDamageTrendChart.
 */
interface MonthlyDamageTrendChartProps {
    /** Monthly aggregated damage incident counts */
    data: MonthlyDamageTrend[];
}

/**
 * Line chart showing the monthly trend of damage incidents over time.
 * Uses red (`#ef4444`) for both the line and data points to visually signal
 * the negative/risk nature of the metric being displayed.
 */
export function MonthlyDamageTrendChart({ data }: MonthlyDamageTrendChartProps) {
    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                    <XAxis
                        dataKey="bulan"
                        stroke="#94a3b8"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        stroke="#94a3b8"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <Tooltip
                        formatter={(value: any) => [`${value} item`, 'Kerusakan']}
                        contentStyle={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            padding: '8px 12px',
                        }}
                    />
                    <Line
                        type="monotone"
                        dataKey="jumlah_rusak"
                        stroke="#ef4444"
                        strokeWidth={2}
                        dot={{ fill: '#ef4444', r: 4 }}
                        activeDot={{ r: 6 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}

/**
 * Props for TopDamagedAssetsChart.
 */
interface TopDamagedAssetsChartProps {
    data: {
        ranking: number;
        nama_aset: string;
        kategori: string;
        jumlah_kerusakan: number;
        kerusakan_terakhir: string;
        status_saat_ini: string;
    }[];
}

/**
 * Horizontal bar chart displaying the top 10 most frequently damaged assets.
 *
 * Key implementation notes:
 * - **Client-side sort**: Data is sorted descending by `jumlah_kerusakan` on the
 *   frontend as a safety measure, even though it is usually pre-sorted by the backend.
 * - **Custom Tooltip**: Renders a rich tooltip with asset name, category, and damage count.
 * - Uses `background={{ fill: '#f1f5f9' }}` to render a grey background track behind
 *   each bar, making it easier to compare values visually.
 */
export function TopDamagedAssetsChart({ data }: TopDamagedAssetsChartProps) {
    // Sort data explicitly just in case, though usually pre-sorted
    const sortedData = [...data].sort((a, b) => b.jumlah_kerusakan - a.jumlah_kerusakan).slice(0, 10);

    return (
        <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    layout="vertical"
                    data={sortedData}
                    margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                >
                    <XAxis type="number" hide />
                    <YAxis
                        dataKey="nama_aset"
                        type="category"
                        width={150}
                        tick={{ fontSize: 11 }}
                        interval={0}
                    />
                    <Tooltip
                        cursor={{ fill: 'transparent' }}
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                                const data = payload[0].payload;
                                return (
                                    <div className="rounded-lg border bg-white p-2 shadow-sm">
                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="flex flex-col">
                                                <span className="text-[0.70rem] uppercase text-muted-foreground">
                                                    Aset
                                                </span>
                                                <span className="font-bold text-muted-foreground">
                                                    {data.nama_aset}
                                                </span>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-[0.70rem] uppercase text-muted-foreground">
                                                    Kategori
                                                </span>
                                                <span className="font-bold text-muted-foreground">
                                                    {data.kategori}
                                                </span>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-[0.70rem] uppercase text-muted-foreground">
                                                    Jumlah Kerusakan
                                                </span>
                                                <span className="font-bold text-red-600">
                                                    {data.jumlah_kerusakan} kali
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            }
                            return null;
                        }}
                    />
                    <Bar
                        dataKey="jumlah_kerusakan"
                        fill="#ef4444"
                        radius={[0, 4, 4, 0]}
                        barSize={20}
                        background={{ fill: '#f1f5f9' }}
                    >
                        <Label
                            position="right"
                            fill="#64748b"
                            fontSize={12}
                            formatter={(value: any) => `${value}x`}
                        />
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
