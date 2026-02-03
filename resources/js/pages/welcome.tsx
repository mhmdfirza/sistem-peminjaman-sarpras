import { Head } from '@inertiajs/react';
import { Box, CheckCircle2, ClipboardCheck, History, ShieldCheck, Warehouse } from 'lucide-react';
import LoginCard from '@/components/auth/login-card';

export default function Welcome() {


    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
            <Head title="Sistem Peminjaman Sarpras" />

            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b border-white/50 bg-white/80 px-4 backdrop-blur-md sm:px-6 lg:px-8">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-950 text-white">
                            <Warehouse className="h-5 w-5" />
                        </div>
                        <span className="text-lg font-bold tracking-tight text-slate-900">
                            Sarpras<span className="text-blue-600">System</span>
                        </span>
                    </div>
                </div>
            </header>

            <main>
                {/* Hero Section */}
                <div className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-8">
                            {/* Hero Text */}
                            <div className="max-w-2xl">
                                <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10 mb-6">
                                    <span className="relative flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                    </span>
                                    Sistem Internal Terintegrasi
                                </div>
                                <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl mb-6 leading-tight">
                                    Sistem Peminjaman <br />
                                    <span className="text-blue-950">Sarana & Prasarana</span>
                                </h1>
                                <p className="text-lg leading-8 text-slate-600 mb-8">
                                    Mendukung pencatatan, validasi, dan pengelolaan peminjaman sarpras
                                    secara terstruktur, aman, dan efisien untuk instansi.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4 text-sm font-semibold text-slate-700">
                                    <div className="flex items-center gap-2">
                                        <CheckCircle2 className="h-5 w-5 text-blue-600" />
                                        <span>Pencatatan Real-time</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <CheckCircle2 className="h-5 w-5 text-blue-600" />
                                        <span>Validasi Bertingkat</span>
                                    </div>
                                </div>
                            </div>

                            {/* Login Card or Welcome Back */}
                            <LoginCard />
                        </div>
                    </div>
                </div>
                {/* Features Section */}
                <div className="bg-white py-16 sm:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl lg:text-center">
                            <h2 className="text-base font-semibold leading-7 text-blue-600">Keunggulan Sistem</h2>
                            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                                Pengelolaan Sarpras Lebih Efisien
                            </p>
                            <p className="mt-6 text-lg leading-8 text-slate-600">
                                Platform terpadu untuk memastikan setiap peminjaman & pengembalian barang tercatat, tervalidasi, dan terlacak dengan baik.
                            </p>
                        </div>
                        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
                                {[
                                    {
                                        name: 'Pencatatan Terstruktur',
                                        description:
                                            'Input data peminjaman barang dengan format standar yang rapi dan mudah dikelola.',
                                        icon: ClipboardCheck,
                                    },
                                    {
                                        name: 'Validasi Berjenjang',
                                        description:
                                            'Sistem approval bertingkat untuk memastikan keabsahan setiap peminjaman barang.',
                                        icon: ShieldCheck,
                                    },
                                    {
                                        name: 'Riwayat & Audit',
                                        description:
                                            'History lengkap setiap transaksi memudahkan proses audit dan pelaporan internal.',
                                        icon: History,
                                    },
                                    {
                                        name: 'Manajemen Stok',
                                        description:
                                            'Pemantauan stok barang masuk secara real-time untuk akurasi data inventaris.',
                                        icon: Box,
                                    },
                                ].map((feature) => (
                                    <div key={feature.name} className="flex flex-col">
                                        <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600/10">
                                                <feature.icon className="h-6 w-6 text-blue-600" aria-hidden="true" />
                                            </div>
                                            {feature.name}
                                        </dt>
                                        <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                            <p className="flex-auto">{feature.description}</p>
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-slate-900" aria-labelledby="footer-heading">
                <h2 id="footer-heading" className="sr-only">
                    Footer
                </h2>
                <div className="mx-auto max-w-7xl px-6 py-8 sm:py-12 lg:px-8">
                    <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                        <div className="flex items-center gap-2 text-white">
                            <Warehouse className="h-5 w-5 text-blue-400" />
                            <p className="text-sm font-semibold">Sistem Peminjaman Sarpras</p>
                        </div>
                        <p className="text-center text-xs leading-5 text-slate-400 md:text-right">
                            &copy; {new Date().getFullYear()} Tugas Akhir Ujian Kompetensi Keahlian <br className="sm:hidden" />
                            <span className="opacity-75">Muhammad Firzatullah Aqila Risfayadi (33) - XII RPL 1</span>
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
