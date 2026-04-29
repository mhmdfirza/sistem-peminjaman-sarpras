@extends('reports.layout')

@section('content')
    <table class="data-table">
        <thead>
            <tr>
                <th>No</th>
                <th>Kode</th>
                <th>Tgl Pinjam</th>
                <th>Peminjam</th>
                <th>Barang</th>
                <th>Jumlah</th>
                <th>Status</th>
                <th>Petugas</th>
            </tr>
        </thead>
        <tbody>
            @forelse($data as $item)
                <tr>
                    <td>{{ $loop->iteration }}</td>
                    <td style="font-family: monospace;">{{ $item->kode_peminjaman }}</td>
                    <td>{{ \Carbon\Carbon::parse($item->tgl_pinjam)->format('d/m/Y') }}</td>
                    <td>{{ $item->user->name ?? '-' }}</td>
                    <td>{{ $item->sarpras->nama ?? '-' }}</td>
                    <td>{{ $item->jumlah }}</td>
                    <td>
                        <span class="badge {{ 
                                            $item->status === 'selesai' ? 'badge-success' :
                ($item->status === 'sedang_dipinjam' ? 'badge-info' :
                    ($item->status === 'pending' ? 'badge-warning' : 'badge-danger')) 
                                        }}">
                            {{ str_replace('_', ' ', $item->status) }}
                        </span>
                    </td>
                    <td>{{ $item->petugas?->name ?? '-' }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="8" style="text-align: center;">Tidak ada data peminjaman ditemukan.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
@endsection