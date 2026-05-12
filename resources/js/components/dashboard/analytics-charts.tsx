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

// Asset Health Pie Chart
interface AssetHealthPieChartProps {
    data: AssetHealthItem[];
}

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

// Maintenance Cost Trend Line Chart
interface MaintenanceTrendLineChartProps {
    data: MaintenanceCostItem[];
}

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

// Top Damaged Assets Bar Chart
interface TopDamagedAssetsBarChartProps {
    data: DamagedAssetItem[];
}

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

// Borrowing Trend Line Chart
interface BorrowingTrendLineChartProps {
    data: {
        new_date: string;
        count: number;
    }[];
}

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

// Top Borrowed Assets Bar Chart
interface TopBorrowedAssetsBarChartProps {
    data: {
        name: string;
        count: number;
    }[];
}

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
