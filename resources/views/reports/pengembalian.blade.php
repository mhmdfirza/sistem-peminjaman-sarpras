@extends('reports.layout')

@section('content')
    <table class="data-table">
        <thead>
            <tr>
                <th>No</th>
                <th>Tgl Kembali</th>
                <th>Peminjam</th>
                <th>Barang</th>
                <th>Kondisi Awal</th>
                <th>Kondisi Akhir</th>
                <th>Petugas</th>
            </tr>
        </thead>
        <tbody>
            @forelse($data as $item)
                <tr>
                    <td>{{ $loop->iteration }}</td>
                    <td>{{ \Carbon\Carbon::parse($item->tgl_pengembalian)->format('d/m/Y') }}</td>
                    <td>{{ $item->peminjaman->user->name ?? '-' }}</td>
                    <td>{{ $item->peminjaman->sarpras->nama ?? '-' }}</td>
                    <td>{{ str_replace('_', ' ', $item->kondisi_awal) }}</td>
                    <td>
                        <span
                            class="badge {{ $item->kondisi_saat_pengembalian === 'baik' ? 'badge-success' : 'badge-danger' }}">
                            {{ str_replace('_', ' ', $item->kondisi_saat_pengembalian) }}
                        </span>
                    </td>
                    <td>{{ $item->petugas->name ?? '-' }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="7" style="text-align: center;">Tidak ada data pengembalian ditemukan.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
@endsection