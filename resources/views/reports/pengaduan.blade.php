@extends('reports.layout')

@section('content')
    <table class="data-table">
        <thead>
            <tr>
                <th>No</th>
                <th>Tgl</th>
                <th>Pelapor</th>
                <th>Judul Pengaduan</th>
                <th>Tingkat</th>
                <th>Status</th>
                <th>Petugas</th>
            </tr>
        </thead>
        <tbody>
            @forelse($data as $item)
                <tr>
                    <td>{{ $loop->iteration }}</td>
                    <td>{{ $item->created_at->format('d/m/Y') }}</td>
                    <td>{{ $item->user->name ?? '-' }}</td>
                    <td>{{ $item->judul }}</td>
                    <td>
                        <span class="badge {{ 
                            $item->priority === 'high' ? 'badge-danger' :
                ($item->priority === 'medium' ? 'badge-warning' : 'badge-info') 
                        }}">
                            {{ $item->priority }}
                        </span>
                    </td>
                    <td>
                        <span class="badge {{ 
                            $item->status === 'resolved' ? 'badge-success' :
                ($item->status === 'in_progress' ? 'badge-warning' : 'badge-secondary') 
                        }}">
                            {{ str_replace('_', ' ', $item->status) }}
                        </span>
                    </td>
                    <td>{{ $item->petugas->name ?? '-' }}</td>
                </tr>
            @empty
                <tr>
                    <td colspan="7" style="text-align: center;">Tidak ada data pengaduan ditemukan.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
@endsection