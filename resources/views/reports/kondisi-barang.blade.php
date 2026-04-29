@extends('reports.layout')

@section('content')
    <table class="data-table">
        <thead>
            <tr>
                <th>No</th>
                <th>Kode</th>
                <th>Nama Barang</th>
                <th>Kategori</th>
                <th>Lokasi</th>
                <th>Stok</th>
                <th>Kondisi</th>
                <th>Status</th>
            </tr>
        </thead>
        <tbody>
            @forelse($data as $item)
                <tr>
                    <td>{{ $loop->iteration }}</td>
                    <td style="font-family: monospace;">{{ $item->kode }}</td>
                    <td>{{ $item->nama }}</td>
                    <td>{{ $item->category->nama_kategori ?? '-' }}</td>
                    <td>{{ $item->lokasi->nama_lokasi ?? '-' }}</td>
                    <td>{{ $item->jumlah_stok }}</td>
                    <td>
                        <span class="badge {{ $item->kondisi_saat_ini === 'baik' ? 'badge-success' : 'badge-warning' }}">
                            {{ str_replace('_', ' ', $item->kondisi_saat_ini) }}
                        </span>
                    </td>
                    <td>
                        <span class="badge {{ $item->status === 'tersedia' ? 'badge-success' : 'badge-secondary' }}">
                            {{ str_replace('_', ' ', $item->status) }}
                        </span>
                    </td>
                </tr>
            @empty
                <tr>
                    <td colspan="8" style="text-align: center;">Tidak ada data barang ditemukan.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
@endsection