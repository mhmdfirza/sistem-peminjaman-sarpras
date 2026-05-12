@extends('reports.layout')

@section('content')
    <h2 style="margin-top: 30px; margin-bottom: 15px;">Ringkasan Kesehatan Aset</h2>
    <table class="data-table" style="margin-bottom: 30px;">
        <tr>
            <th colspan="2" style="background-color: #f0f0f0; text-align: left; padding: 10px;">Statistik Utama</th>
        </tr>
        <tr>
            <td style="width: 50%; padding: 8px;"><strong>Total Aset</strong></td>
            <td style="padding: 8px;">{{ $data['summary']['totalAssets'] }}</td>
        </tr>
        <tr>
            <td style="padding: 8px;"><strong>Kondisi Baik</strong></td>
            <td style="padding: 8px;">{{ $data['summary']['healthyPercent'] }}%</td>
        </tr>
        <tr>
            <td style="padding: 8px;"><strong>Rusak Ringan/Berat</strong></td>
            <td style="padding: 8px;">{{ $data['summary']['severelyDamaged'] + $data['summary']['needsMaintenance'] }}</td>
        </tr>
        <tr>
            <td style="padding: 8px;"><strong>Hilang</strong></td>
            <td style="padding: 8px;">{{ $data['summary']['lostAssets'] }}</td>
        </tr>
    </table>

    <h2 style="margin-top: 30px; margin-bottom: 15px;">Top 10 Barang Sering Rusak</h2>
    <table class="data-table">
        <thead>
            <tr>
                <th>Ranking</th>
                <th>Nama Aset</th>
                <th>Kategori</th>
                <th>Jumlah Kerusakan</th>
                <th>Kerusakan Terakhir</th>
                <th>Kondisi Saat Ini</th>
            </tr>
        </thead>
        <tbody>
            @forelse($data['topDamagedAssets'] as $item)
                <tr>
                    <td>{{ $item['ranking'] }}</td>
                    <td>{{ $item['nama_aset'] }}</td>
                    <td>{{ $item['kategori'] }}</td>
                    <td>{{ $item['jumlah_kerusakan'] }}</td>
                    <td>{{ \Carbon\Carbon::parse($item['kerusakan_terakhir'])->format('d/m/Y') }}</td>
                    <td>{{ str_replace('_', ' ', ucfirst($item['status_saat_ini'])) }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="6" style="text-align: center;">Tidak ada data kerusakan ditemukan.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
@endsection
