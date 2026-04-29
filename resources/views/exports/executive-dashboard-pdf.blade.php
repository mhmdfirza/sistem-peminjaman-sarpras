<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <title>Executive Dashboard Report</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            color: #333;
            padding: 40px;
            font-size: 13px;
        }

        h1 {
            font-size: 22px;
            margin-bottom: 4px;
            color: #1e293b;
        }

        h2 {
            font-size: 16px;
            margin: 24px 0 12px;
            color: #334155;
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 6px;
        }

        .subtitle {
            color: #64748b;
            font-size: 12px;
            margin-bottom: 20px;
        }

        .grid {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-bottom: 16px;
        }

        .kpi-card {
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 14px 18px;
            min-width: 140px;
            flex: 1;
        }

        .kpi-card .label {
            font-size: 11px;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: .5px;
        }

        .kpi-card .value {
            font-size: 24px;
            font-weight: 700;
            color: #1e293b;
            margin-top: 4px;
        }

        .kpi-card .sub {
            font-size: 11px;
            color: #94a3b8;
            margin-top: 2px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 16px;
        }

        th,
        td {
            border: 1px solid #e2e8f0;
            padding: 8px 12px;
            text-align: left;
        }

        th {
            background: #f8fafc;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: .5px;
            color: #475569;
        }

        .alert {
            padding: 10px 14px;
            border-radius: 6px;
            margin-bottom: 8px;
            font-size: 12px;
        }

        .alert-warning {
            background: #fef3c7;
            color: #92400e;
            border: 1px solid #fde68a;
        }

        .alert-danger {
            background: #fee2e2;
            color: #991b1b;
            border: 1px solid #fecaca;
        }

        .footer {
            margin-top: 32px;
            border-top: 1px solid #e2e8f0;
            padding-top: 12px;
            font-size: 11px;
            color: #94a3b8;
        }

        @media print {
            body {
                padding: 20px;
            }
        }
    </style>
</head>

<body>
    <h1>📊 Executive Dashboard Report</h1>
    <p class="subtitle">Sistem Peminjaman Sarana & Prasarana — Digenerate: {{ $generated }}</p>

    {{-- Section 1: KPI Overview --}}
    <h2>1. KPI Overview</h2>
    <div class="grid">
        <div class="kpi-card">
            <div class="label">Total Master Barang</div>
            <div class="value">{{ $data['kpiOverview']['total_master'] }}</div>
        </div>
        <div class="kpi-card">
            <div class="label">Total Unit</div>
            <div class="value">{{ $data['kpiOverview']['total_units'] }}</div>
        </div>
        <div class="kpi-card">
            <div class="label">Available</div>
            <div class="value">{{ $data['kpiOverview']['available'] }}</div>
        </div>
        <div class="kpi-card">
            <div class="label">On Loan</div>
            <div class="value">{{ $data['kpiOverview']['on_loan'] }}</div>
        </div>
        <div class="kpi-card">
            <div class="label">Rusak Ringan</div>
            <div class="value">{{ $data['kpiOverview']['rusak_ringan'] }}</div>
        </div>
        <div class="kpi-card">
            <div class="label">Rusak Berat</div>
            <div class="value">{{ $data['kpiOverview']['rusak_berat'] }}</div>
        </div>
        <div class="kpi-card">
            <div class="label">Hilang</div>
            <div class="value">{{ $data['kpiOverview']['hilang'] }}</div>
        </div>
    </div>
    <div class="grid">
        <div class="kpi-card">
            <div class="label">Total Pengajuan</div>
            <div class="value">{{ $data['kpiOverview']['total_submissions'] }}</div>
        </div>
        <div class="kpi-card">
            <div class="label">Pengajuan Bulan Ini</div>
            <div class="value">{{ $data['kpiOverview']['submissions_month'] }}</div>
        </div>
        <div class="kpi-card">
            <div class="label">Pengajuan Tahun Ini</div>
            <div class="value">{{ $data['kpiOverview']['submissions_year'] }}</div>
        </div>
    </div>

    {{-- Section 2: Utilization --}}
    <h2>2. Utilisasi Aset</h2>
    <p>Utilization Rate saat ini: <strong>{{ $data['utilizationRate']['current_rate'] }}%</strong>
        ({{ $data['utilizationRate']['on_loan_now'] }} / {{ $data['utilizationRate']['active_units'] }} unit aktif)</p>

    {{-- Section 3: Top Borrowed --}}
    <h2>3. Barang Paling Sering Dipinjam</h2>
    <table>
        <thead>
            <tr>
                <th>#</th>
                <th>Nama Barang</th>
                <th>Kode</th>
                <th>Frekuensi</th>
            </tr>
        </thead>
        <tbody>
            @foreach($data['topBorrowed']['top_units'] as $i => $item)
                <tr>
                    <td>{{ $i + 1 }}</td>
                    <td>{{ $item['name'] }}</td>
                    <td>{{ $item['code'] }}</td>
                    <td>{{ $item['count'] }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    {{-- Section 4: Damage --}}
    <h2>4. Monitoring Kerusakan & Risiko</h2>
    <div class="grid">
        <div class="kpi-card">
            <div class="label">Rusak Ringan</div>
            <div class="value">{{ $data['damageRisk']['pct_rusak_ringan'] }}%</div>
            <div class="sub">{{ $data['damageRisk']['rusak_ringan'] }} unit</div>
        </div>
        <div class="kpi-card">
            <div class="label">Rusak Berat</div>
            <div class="value">{{ $data['damageRisk']['pct_rusak_berat'] }}%</div>
            <div class="sub">{{ $data['damageRisk']['rusak_berat'] }} unit</div>
        </div>
        <div class="kpi-card">
            <div class="label">Hilang</div>
            <div class="value">{{ $data['damageRisk']['pct_hilang'] }}%</div>
            <div class="sub">{{ $data['damageRisk']['hilang'] }} unit</div>
        </div>
    </div>
    @foreach($data['damageRisk']['alerts'] as $alert)
        <div class="alert alert-{{ $alert['type'] }}">🚨 {{ $alert['message'] }}</div>
    @endforeach

    {{-- Section 5: Return Analysis --}}
    <h2>5. Analisis Waktu Pengembalian</h2>
    <div class="grid">
        <div class="kpi-card">
            <div class="label">Rata-rata Durasi</div>
            <div class="value">{{ $data['returnAnalysis']['avg_duration'] }} hari</div>
        </div>
        <div class="kpi-card">
            <div class="label">Tepat Waktu</div>
            <div class="value">{{ $data['returnAnalysis']['on_time_count'] }}</div>
        </div>
        <div class="kpi-card">
            <div class="label">Terlambat</div>
            <div class="value">{{ $data['returnAnalysis']['late_count'] }}</div>
            <div class="sub">{{ $data['returnAnalysis']['late_pct'] }}%</div>
        </div>
    </div>

    {{-- Section 6: Dept/Location --}}
    <h2>6. Analisis Per Departemen</h2>
    <table>
        <thead>
            <tr>
                <th>Departemen</th>
                <th>Jumlah Peminjaman</th>
            </tr>
        </thead>
        <tbody>
            @foreach($data['deptLocation']['per_department'] as $dept)
                <tr>
                    <td>{{ $dept['name'] }}</td>
                    <td>{{ $dept['count'] }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    {{-- Section 7: Condition History --}}
    <h2>7. Histori Kondisi Aset</h2>
    <p>Total perubahan kondisi tahun berjalan: <strong>{{ $data['conditionHistory']['total_changes'] }}</strong></p>

    <div class="footer">
        <p>Laporan ini digenerate secara otomatis pada {{ $generated }} oleh Sistem Peminjaman Sarpras</p>
    </div>
</body>

</html>