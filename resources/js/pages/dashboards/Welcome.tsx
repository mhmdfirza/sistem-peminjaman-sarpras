import { Head } from '@inertiajs/react';
import { ShieldAlert } from 'lucide-react';

import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Welcome() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Welcome" />
            <div className="flex h-[80vh] flex-1 flex-col items-center justify-center gap-4 p-4">
                <div className="rounded-full bg-orange-100 p-6 dark:bg-orange-900/20">
                    <ShieldAlert className="h-12 w-12 text-orange-600 dark:text-orange-400" />
                </div>
                <div className="text-center">
                    <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
                        Akses Terbatas
                    </h2>
                    <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">
                        Akun Anda berhasil login tetapi belum memiliki role spesifik yang ditetapkan.
                        Silakan hubungi administrator sistem untuk mendapatkan akses menu yang sesuai.
                    </p>
                </div>
            </div>
        </AppLayout>
    );
}
