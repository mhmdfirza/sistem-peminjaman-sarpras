import { InertiaLinkProps } from '@inertiajs/react';
import { LucideIcon } from 'lucide-react';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: string;
    icon?: LucideIcon;
    isActive?: boolean;
    items?: {
        title: string;
        href: string;
    }[];
}

export interface SharedData {
    name: string;
    auth: Auth;
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    role: string;
    username: string;
    status?: string;
    plain_password?: string;
    created_at: string;
    updated_at: string;
    deleted_at?: string | null;
    lokasi_tugas_id?: number;
    [key: string]: unknown; // This allows for additional properties...
}

export interface Category {
    id: number;
    nama_kategori: string;
    deskripsi?: string;
    created_at?: string;
    updated_at?: string;
    deleted_at?: string | null;
}

export interface Location {
    id: number;
    nama_lokasi: string;
    departemen_id?: number;
    created_at?: string;
    updated_at?: string;
    deleted_at?: string | null;
}

export interface Sarpras {
    id: number;
    kode: string;
    nama: string;
    merk?: string | null;
    image?: string | null;
    keterangan: 'asset' | 'consumable';
    category_id: number;
    lokasi_id: number;
    jumlah_stok: number;
    kondisi_saat_ini: string;
    status: 'tersedia' | 'dipinjam' | 'maintenance';
    catatan?: string | null;
    tanggal_maintenance?: string | null;
    frekuensi_maintenance?: string | null;
    parent_id?: number | null;
    qr_code?: string | null;
    created_at: string;
    updated_at: string;
    deleted_at?: string | null;
    // Relations
    category?: Category;
    lokasi?: Location;
    parent?: Sarpras;
    children?: Sarpras[];
}
