import { Link, useForm, usePage, router } from '@inertiajs/react';
import { LayoutDashboard, Loader2, Lock, LogOut, Eye, EyeOff } from 'lucide-react';
import { FormEventHandler, useState } from 'react';
import { SharedData } from '@/types';

export default function LoginCard() {
    const { auth } = usePage<SharedData>().props;
    const { data, setData, post, processing, errors } = useForm({
        username: '', // Changed from email
        password: '',
        remember: false,
    });
    const [showPassword, setShowPassword] = useState(false);


    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/login', {
            preserveScroll: true,
            // Inertia will automatically follow the redirect from Laravel/Fortify
            // This allows session regeneration to work properly
            onError: (errors) => {
                console.error('Login failed:', errors);
            },
        });
    };

    const handleLogout = (e: React.MouseEvent) => {
        e.preventDefault();

        // Use Inertia router for proper CSRF token regeneration
        router.post('/logout', {}, {
            preserveState: false,  // CRITICAL: Force fresh state
            preserveScroll: false,
            onSuccess: () => {
                // Inertia will automatically:
                // 1. Clear all cache
                // 2. Reload page with fresh CSRF token
                // 3. Reset component state
                router.reload({ only: [] }); // Force full page reload with fresh data
            },
            onError: (errors) => {
                console.error('Logout failed:', errors);
            }
        });
    };

    return (
        <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:ml-auto">
            <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 opacity-10 blur-xl"></div>
            <div className="relative rounded-2xl bg-white shadow-xl ring-1 ring-slate-900/5">
                <div className="p-8">
                    {auth.user ? (
                        <div className="text-center">
                            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                                <LayoutDashboard className="h-8 w-8" />
                            </div>
                            <h2 className="text-xl font-bold text-slate-900">Halo, {auth.user.name}</h2>
                            <p className="text-sm text-slate-500 mb-6">Anda sudah login sebagai <span className="font-semibold capitalize">{auth.user.role}</span></p>

                            <div className="space-y-3">
                                <Link
                                    href="/dashboard"
                                    className="flex w-full justify-center items-center gap-2 rounded-md bg-blue-950 px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-slate-900 transition-colors">
                                    <LayoutDashboard className="h-4 w-4" />
                                    Ke Dashboard
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="flex w-full justify-center items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold leading-6 text-slate-700 hover:bg-slate-50 transition-colors">
                                    <LogOut className="h-4 w-4" />
                                    Ganti Akun
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="mb-6">
                                <h2 className="text-xl font-bold text-slate-900">Login Pengguna</h2>
                                <p className="text-sm text-slate-500">Masuk untuk mengakses sistem sarpras</p>
                            </div>

                            <form onSubmit={submit} className="space-y-5">
                                <div>
                                    <label htmlFor="username" className="block text-sm font-medium leading-6 text-slate-900">
                                        Username
                                    </label>
                                    <div className="mt-2">
                                        <input
                                            id="username"
                                            type="text" // Changed from email
                                            name="username" // Changed from email
                                            value={data.username} // Changed from email
                                            onChange={(e) => setData('username', e.target.value)} // Changed from email
                                            autoComplete="username"
                                            required
                                            className="block w-full rounded-md border-0 px-2.5 py-2.5 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                                            placeholder="NIP / NISN / Username" // Changed placeholder
                                        />
                                        {errors.username && ( // Changed from email
                                            <p className="mt-1 text-xs text-red-600">{errors.username}</p> // Changed from email
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="password" className="block text-sm font-medium leading-6 text-slate-900">
                                        Password
                                    </label>
                                    <div className="mt-2 relative">
                                        <input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            autoComplete="current-password"
                                            required
                                            className="block w-full rounded-md border-0 px-2.5 py-2.5 pr-10 text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                                            placeholder="••••••••"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 transition-colors"
                                        >
                                            {showPassword ? (
                                                <EyeOff className="h-4 w-4" />
                                            ) : (
                                                <Eye className="h-4 w-4" />
                                            )}
                                        </button>
                                        {errors.password && (
                                            <p className="mt-1 text-xs text-red-600">{errors.password}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <input
                                            id="remember-me"
                                            name="remember-me"
                                            type="checkbox"
                                            checked={data.remember}
                                            onChange={(e) => setData('remember', e.target.checked)}
                                            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                                        />
                                        <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-900">
                                            Ingat saya
                                        </label>
                                    </div>
                                    <div className="text-sm">
                                        <Link href="/forgot-password" className="font-semibold text-blue-600 hover:text-blue-500 transition-colors">
                                            Lupa password?
                                        </Link>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex w-full justify-center rounded-md bg-blue-950 px-3 py-2.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-75 disabled:cursor-wait transition-colors"
                                >
                                    {processing && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                                    Login ke Sistem
                                </button>
                            </form>

                            <div className="mt-6 border-t border-slate-100 pt-6">
                                <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                                    <Lock className="h-3 w-3" />
                                    <span>Akses terbatas untuk pegawai internal</span>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
