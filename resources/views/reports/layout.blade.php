<!DOCTYPE html>
<html>

<head>
    <meta charset="utf-8">
    <title>{{ $title }}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            font-size: 12px;
            color: #333;
            line-height: 1.4;
        }

        .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #444;
            padding-bottom: 10px;
        }

        .header h1 {
            margin: 0;
            text-transform: uppercase;
            font-size: 20px;
        }

        .header p {
            margin: 5px 0 0;
            color: #666;
        }

        .info {
            margin-bottom: 20px;
        }

        .info table {
            width: 100%;
        }

        .info td {
            vertical-align: top;
        }

        .info-label {
            font-weight: bold;
            width: 120px;
        }

        table.data-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }

        table.data-table th,
        table.data-table td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
        }

        table.data-table th {
            background-color: #f2f2f2;
            font-weight: bold;
            text-transform: uppercase;
            font-size: 10px;
        }

        .footer {
            position: fixed;
            bottom: 0;
            width: 100%;
            text-align: right;
            font-size: 10px;
            color: #999;
            border-top: 1px solid #ddd;
            padding-top: 5px;
        }

        .badge {
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 10px;
            text-transform: uppercase;
            font-weight: bold;
        }

        .badge-success {
            background-color: #dcfce7;
            color: #166534;
        }

        .badge-warning {
            background-color: #fef9c3;
            color: #854d0e;
        }

        .badge-danger {
            background-color: #fee2e2;
            color: #991b1b;
        }

        .badge-info {
            background-color: #dbeafe;
            color: #1e40af;
        }

        .badge-secondary {
            background-color: #f3f4f6;
            color: #374151;
        }
    </style>
</head>

<body>
    <div class="header">
        <h1>LAPORAN SISTEM SARPRAS</h1>
        <p>{{ $title }}</p>
    </div>

    <div class="info">
        <table>
            <tr>
                <td class="info-label">Dicetak Pada:</td>
                <td>{{ $generated_at }}</td>
            </tr>
            @if(isset($filters) && count($filters) > 0)
                <tr>
                    <td class="info-label">Filter:</td>
                    <td>
                        @foreach($filters as $key => $value)
                            @if($value && $value !== 'all')
                                <span style="text-transform: capitalize;">{{ str_replace('_', ' ', $key) }}</span>:
                                {{ $value }}@if(!$loop->last), @endif
                            @endif
                        @endforeach
                    </td>
                </tr>
            @endif
        </table>
    </div>

    <div class="content">
        @yield('content')
    </div>

    <div class="footer">
        Halaman <span class="pagenum"></span> | UKK Sistem Peminjaman Sarpras | {{ date('Y') }}
    </div>
</body>

</html>