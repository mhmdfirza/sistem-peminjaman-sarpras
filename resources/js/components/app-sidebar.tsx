import { Link, usePage } from '@inertiajs/react';
import {
    Activity,
    AlertCircle,
    Archive,
    BarChart3,
    BookOpen,
    Boxes,
    ClipboardCheck,
    ClipboardList,
    FileBarChart,
    Folder,
    LayoutGrid,
    Search,
    Settings,
    Users,
} from 'lucide-react';

import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { type NavItem, type SharedData } from '@/types';

import AppLogo from './app-logo';

const adminNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Executive Dashboard',
        href: '/admin/executive-dashboard',
        icon: BarChart3,
    },
    {
        title: 'Manajemen User',
        href: '/admin/users',
        icon: Users,
    },
    {
        title: 'Manajemen Sarpras',
        href: '#',
        icon: Archive,
        items: [
            {
                title: 'Data Sarpras',
                href: '/sarpras',
            },
            {
                title: 'Lokasi Sarpras',
                href: '/admin/locations',
            },
            {
                title: 'Kategori Sarpras',
                href: '/admin/categories',
            },
            {
                title: 'Departemen',
                href: '/admin/departments',
            },
        ],
    },
    {
        title: 'Manajemen Peminjaman',
        href: '/peminjaman',
        icon: ClipboardList,
    },
    {
        title: 'Pengembalian & Kondisi',
        href: '/pengembalian',
        icon: ClipboardCheck,
    },
    {
        title: 'Pengaduan',
        href: '/pengaduan',
        icon: AlertCircle,
    },
    {
        title: 'Laporan',
        href: '#',
        icon: FileBarChart,
        items: [
            {
                title: 'Asset Health',
                href: '/admin/laporan/asset-health',
            },
            {
                title: 'Peminjaman',
                href: '/admin/laporan/peminjaman',
            },
            {
                title: 'Pengembalian',
                href: '/admin/laporan/pengembalian',
            },
            {
                title: 'Kondisi Barang',
                href: '/admin/laporan/kondisi-barang',
            },
            {
                title: 'Pengaduan',
                href: '/admin/laporan/pengaduan',
            },
        ],
    },
    {
        title: 'Activity Log',
        href: '/admin/activity-log',
        icon: Activity,
    },
    {
        title: 'Trash / Sampah',
        href: '/admin/trash',
        icon: Archive,
    },
];

const petugasNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Manajemen Peminjaman',
        href: '/peminjaman',
        icon: ClipboardList,
    },
    {
        title: 'Pengembalian Barang',
        href: '/pengembalian',
        icon: ClipboardCheck,
    },
    {
        title: 'Daftar Sarpras',
        href: '/sarpras',
        icon: Archive,
    },
    {
        title: 'Pengaduan',
        href: '/pengaduan',
        icon: AlertCircle,
    },
];

const userNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Ajukan Peminjaman',
        href: '/peminjaman/create', // Creating this route next
        icon: ClipboardCheck,
    },
    {
        title: 'Riwayat Peminjaman',
        href: '/peminjaman', // Leads to index
        icon: ClipboardList,
    },
    {
        title: 'Pengaduan',
        href: '/pengaduan',
        icon: AlertCircle,
    },
    {
        title: 'Profil',
        href: '/settings/profile',
        icon: Users,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: Folder,
    },
];

export function AppSidebar() {
    const { auth } = usePage<SharedData>().props;
    const role = auth.user?.role;

    // Debug visual
    console.log("Current User Role:", role);

    const navItems = role === 'admin'
        ? adminNavItems
        : role === 'petugas'
            ? petugasNavItems
            : userNavItems;

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch className="flex flex-col items-start">
                                <AppLogo />
                                <span className="text-[10px] uppercase tracking-wider text-muted-foreground pl-2">
                                    Role: {role || 'Cek Console'}
                                </span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={navItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
