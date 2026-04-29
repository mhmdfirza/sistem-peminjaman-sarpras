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
} from 'recharts';
import type {
    AssetHealthItem,
    DamagedAssetItem,
    MaintenanceCostItem,
} from '@/lib/mock-analytics-data';

/**
 * Props for AssetHealthPieChart.
 */
interface AssetHealthPieChartProps {
    /** Asset condition distribution data (e.g., Baik, Rusak Ringan, Rusak Berat, Hilang) */
    data: AssetHealthItem[];
}

/**
 * Displays a pie chart summarising the current health/condition distribution of all assets.
 *
 * Renders custom percentage labels positioned at the geometric midpoint of each slice
 * using polar-to-Cartesian coordinate conversion (RADIAN constant). Colors are 
 * driven by the `color` property of each `AssetHealthItem` to match the backend palette.
 */
export function AssetHealthPieChart({ data }: AssetHealthPieChartProps) {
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
        <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={renderCustomizedLabel}
                        outerRadius={90}
                        fill="#8884d8"
                        dataKey="value"
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value: number | undefined) => [`${value ?? 0} item`, 'Jumlah']}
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
 * Props for MaintenanceTrendLineChart.
 */
interface MaintenanceTrendLineChartProps {
    /** Monthly maintenance cost data, keyed by month string */
    data: MaintenanceCostItem[];
}

/**
 * Displays a line chart of maintenance cost trends over time.
 *
 * Y-axis values are formatted into a human-readable short form (e.g., "Rp 2.5jt")
 * while the tooltip displays the full Rupiah value with Indonesian locale formatting.
 */
export function MaintenanceTrendLineChart({ data }: MaintenanceTrendLineChartProps) {
    const formatCurrency = (value: number) => {
        return `Rp ${(value / 1000000).toFixed(1)}jt`;
    };

    return (
        <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={data}
                    margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                >
                    <XAxis
                        dataKey="month"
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
                        tickFormatter={formatCurrency}
                    />
                    <Tooltip
                        formatter={(value: number | undefined) => [
                            `Rp ${(value ?? 0).toLocaleString('id-ID')}`,
                            'Biaya Maintenance',
                        ]}
                        contentStyle={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            padding: '8px 12px',
                        }}
                    />
                    <Line
                        type="monotone"
                        dataKey="biaya"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={{ fill: '#3b82f6', r: 4 }}
                        activeDot={{ r: 6 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}

/**
 * Props for TopDamagedAssetsBarChart.
 */
interface TopDamagedAssetsBarChartProps {
    /** List of the most frequently damaged assets with their damage frequency count */
    data: DamagedAssetItem[];
}

/**
 * Displays a horizontal bar chart of assets ranked by damage frequency.
 *
 * This is the visual frontend for the `assetHealth()` damage frequency algorithm
 * in `LaporanController`. The horizontal layout (`layout="vertical"`) accommodates
 * long asset names on the Y-axis without truncation.
 */
export function TopDamagedAssetsBarChart({ data }: TopDamagedAssetsBarChartProps) {
    return (
        <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    layout="vertical"
                    margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                >
                    <XAxis type="number" stroke="#94a3b8" fontSize={12} />
                    <YAxis
                        dataKey="nama"
                        type="category"
                        stroke="#94a3b8"
                        fontSize={11}
                        width={150}
                        tickLine={false}
                    />
                    <Tooltip
                        formatter={(value: number | undefined) => [`${value ?? 0}x rusak`, 'Frekuensi']}
                        contentStyle={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            padding: '8px 12px',
                        }}
                    />
                    <Bar dataKey="jumlah_rusak" fill="#ef4444" radius={[0, 4, 4, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

/**
 * Props for BorrowingTrendLineChart.
 */
interface BorrowingTrendLineChartProps {
    /** Daily borrowing count data with date string keys */
    data: {
        new_date: string;
        count: number;
    }[];
}

/**
 * Displays a line chart of daily borrowing activity over a recent time period.
 *
 * Data is sourced from the admin dashboard's trend aggregation query.
 * Uses `new_date` as the X-axis key (raw date string from the backend).
 */
export function BorrowingTrendLineChart({ data }: BorrowingTrendLineChartProps) {
    return (
        <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart
                    data={data}
                    margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                >
                    <XAxis
                        dataKey="new_date"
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
                        formatter={(value: number | undefined) => [
                            `${value ?? 0} kali`,
                            'Peminjaman',
                        ]}
                        contentStyle={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            padding: '8px 12px',
                        }}
                    />
                    <Line
                        type="monotone"
                        dataKey="count"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={{ fill: '#3b82f6', r: 4 }}
                        activeDot={{ r: 6 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}

/**
 * Props for TopBorrowedAssetsBarChart.
 */
interface TopBorrowedAssetsBarChartProps {
    /** List of top-borrowed assets with name and total borrow count */
    data: {
        name: string;
        count: number;
    }[];
}

/**
 * Displays a horizontal bar chart ranking the most frequently borrowed assets.
 *
 * Useful for identifying high-demand assets that may need increased procurement
 * or stock allocation. Uses blue bars to visually differentiate from the
 * damage frequency chart (red bars in `TopDamagedAssetsBarChart`).
 */
export function TopBorrowedAssetsBarChart({ data }: TopBorrowedAssetsBarChartProps) {
    return (
        <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    layout="vertical"
                    margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                >
                    <XAxis type="number" stroke="#94a3b8" fontSize={12} />
                    <YAxis
                        dataKey="name"
                        type="category"
                        stroke="#94a3b8"
                        fontSize={11}
                        width={150}
                        tickLine={false}
                    />
                    <Tooltip
                        formatter={(value: number | undefined) => [`${value ?? 0} kali`, 'Dipinjam']}
                        contentStyle={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            padding: '8px 12px',
                        }}
                    />
                    <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
