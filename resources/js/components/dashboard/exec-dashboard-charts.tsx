import {
    Bar,
    BarChart,
    CartesianGrid,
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

const COLORS = {
    primary: '#3b82f6',
    success: '#22c55e',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#06b6d4',
    purple: '#8b5cf6',
    slate: '#64748b',
    indigo: '#6366f1',
    emerald: '#10b981',
    rose: '#f43f5e',
};

const PALETTE = [COLORS.primary, COLORS.success, COLORS.warning, COLORS.danger, COLORS.purple, COLORS.info, COLORS.indigo, COLORS.emerald, COLORS.rose, COLORS.slate];

// ─── Utilization Line Chart (monthly) ────────────────────────────────

interface UtilizationMonthly {
    month: string;
    label: string;
    rate: number;
    units_loaned: number;
}

export function UtilizationLineChart({ data }: { data: UtilizationMonthly[] }) {
    return (
        <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} unit="%" />
                <Tooltip
                    contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }}
                    formatter={(value: number) => [`${value}%`, 'Utilization Rate']}
                />
                <Line type="monotone" dataKey="rate" stroke={COLORS.primary} strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
            </LineChart>
        </ResponsiveContainer>
    );
}

// ─── Utilization Bar Chart (per-category) ────────────────────────────

interface CategoryUtil {
    category: string;
    total_units: number;
    on_loan: number;
    rate: number;
}

export function UtilizationBarChart({ data }: { data: CategoryUtil[] }) {
    return (
        <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="number" tick={{ fontSize: 11 }} unit="%" />
                <YAxis dataKey="category" type="category" tick={{ fontSize: 11 }} width={120} />
                <Tooltip
                    contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }}
                    formatter={(value: number) => [`${value}%`, 'Rate']}
                />
                <Bar dataKey="rate" fill={COLORS.primary} radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
        </ResponsiveContainer>
    );
}

// ─── Top Borrowed Horizontal Bar Chart ───────────────────────────────

interface TopItem {
    name: string;
    code?: string;
    count: number;
}

export function TopBorrowedBarChart({ data }: { data: TopItem[] }) {
    return (
        <ResponsiveContainer width="100%" height={Math.max(280, data.length * 36)}>
            <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={140} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Bar dataKey="count" name="Frekuensi" radius={[0, 4, 4, 0]} barSize={18}>
                    {data.map((_, index) => (
                        <Cell key={index} fill={PALETTE[index % PALETTE.length]} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}

// ─── Damage Monthly Trend Line Chart ─────────────────────────────────

interface DamageTrend {
    month: string;
    label: string;
    count: number;
}

export function DamageTrendLineChart({ data }: { data: DamageTrend[] }) {
    return (
        <ResponsiveContainer width="100%" height={260}>
            <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Line type="monotone" dataKey="count" name="Kerusakan" stroke={COLORS.danger} strokeWidth={2} dot={{ r: 3 }} />
            </LineChart>
        </ResponsiveContainer>
    );
}

// ─── Return Time Pie Chart ───────────────────────────────────────────

interface PieItem {
    name: string;
    value: number;
}

export function ReturnTimePieChart({ data }: { data: PieItem[] }) {
    const pieColors = [COLORS.success, COLORS.danger];

    return (
        <ResponsiveContainer width="100%" height={260}>
            <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={90}
                    paddingAngle={3}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                    {data.map((_, index) => (
                        <Cell key={index} fill={pieColors[index % pieColors.length]} />
                    ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, fontSize: 12 }} />
                <Legend />
            </PieChart>
        </ResponsiveContainer>
    );
}

// ─── Late Trend Line Chart ───────────────────────────────────────────

interface LateTrend {
    month: string;
    label: string;
    total: number;
    late: number;
    on_time: number;
    late_pct: number;
}

export function LateTrendLineChart({ data }: { data: LateTrend[] }) {
    return (
        <ResponsiveContainer width="100%" height={260}>
            <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Legend />
                <Line type="monotone" dataKey="on_time" name="Tepat Waktu" stroke={COLORS.success} strokeWidth={2} />
                <Line type="monotone" dataKey="late" name="Terlambat" stroke={COLORS.danger} strokeWidth={2} />
            </LineChart>
        </ResponsiveContainer>
    );
}

// ─── Department Analysis Bar Chart ───────────────────────────────────

interface DeptItem {
    name: string;
    count: number;
}

export function DeptAnalysisBarChart({ data }: { data: DeptItem[] }) {
    return (
        <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Bar dataKey="count" name="Peminjaman" fill={COLORS.indigo} radius={[4, 4, 0, 0]} barSize={30}>
                    {data.map((_, index) => (
                        <Cell key={index} fill={PALETTE[index % PALETTE.length]} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}

// ─── Location Utilization Bar Chart ──────────────────────────────────

interface LocationItem {
    name: string;
    total_units: number;
    on_loan: number;
    loan_count: number;
    utilization: number;
}

export function LocationUtilBarChart({ data }: { data: LocationItem[] }) {
    return (
        <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="number" tick={{ fontSize: 11 }} unit="%" />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={120} />
                <Tooltip
                    contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }}
                    formatter={(value: number) => [`${value}%`, 'Utilisasi']}
                />
                <Bar dataKey="utilization" name="Utilisasi" fill={COLORS.emerald} radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
        </ResponsiveContainer>
    );
}

// ─── Condition History Bar Chart ─────────────────────────────────────

interface ConditionChange {
    month: string;
    label: string;
    count: number;
}

export function ConditionHistoryBarChart({ data }: { data: ConditionChange[] }) {
    return (
        <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', fontSize: 12 }} />
                <Bar dataKey="count" name="Perubahan" fill={COLORS.purple} radius={[4, 4, 0, 0]} barSize={24} />
            </BarChart>
        </ResponsiveContainer>
    );
}
