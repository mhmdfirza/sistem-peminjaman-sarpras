import { Link, usePage } from '@inertiajs/react';
import {
    Activity,
    AlertCircle,
    Archive,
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
        title: 'Manajemen User',
        href: '/users',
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
                href: '/locations',
            },
            {
                title: 'Kategori Sarpras',
                href: '/categories',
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
        href: '/pengaduan-manage',
        icon: AlertCircle,
    },
    {
        title: 'Laporan',
        href: '#',
        icon: FileBarChart,
        items: [
            {
                title: 'Asset Health',
                href: '/laporan/asset-health',
            },
            {
                title: 'Peminjaman',
                href: '/laporan/peminjaman',
            },
            {
                title: 'Pengembalian',
                href: '/laporan/pengembalian',
            },
            {
                title: 'Kondisi Barang',
                href: '/laporan/kondisi-barang',
            },
            {
                title: 'Pengaduan',
                href: '/laporan/pengaduan',
            },
        ],
    },
    {
        title: 'Activity Log',
        href: '/activity-log',
        icon: Activity,
    },
];

const petugasNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Peminjaman',
        href: '/peminjaman',
        icon: ClipboardCheck,
    },
    {
        title: 'Pengembalian',
        href: '/pengembalian',
        icon: ClipboardList,
    },
    {
        title: 'Pengaduan',
        href: '/pengaduan-manage',
        icon: AlertCircle,
    },
    {
        title: 'Data Sarpras',
        href: '/sarpras',
        icon: Archive,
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
        href: '/loans/create',
        icon: ClipboardCheck,
    },
    {
        title: 'Riwayat Peminjaman',
        href: '/loans/history',
        icon: ClipboardList,
    },
    {
        title: 'Pengaduan',
        href: '/issues/create',
        icon: AlertCircle,
    },
    {
        title: 'Profil',
        href: '/profile',
        icon: Users, // Using Users as profile placeholder
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: Folder,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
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
