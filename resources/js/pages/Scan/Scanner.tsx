import React, { useEffect, useState, useRef } from 'react';
import { Head, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import axios from 'axios';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, AlertCircle, CheckCircle2, Camera } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Html5Qrcode, Html5QrcodeSupportedFormats } from 'html5-qrcode';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

/**
 * Full-page QR code scanner for borrowers (User/Guru/Murid) to confirm pickup or return.
 *
 * **Camera Lifecycle**:
 * - `Html5Qrcode` is initialized inside a `setTimeout(100ms)` to ensure the `#reader` DOM
 *   element is mounted by React before the library tries to access it.
 * - A 500ms auto-start timer fires on mount (and after every scan reset via `scanResult` effect).
 * - Unmount cleanup uses **manual track stopping** (iterating `MediaStream.getTracks()`) instead
 *   of `scanner.stop()` to avoid a `removeChild` race condition between React and the library.
 *
 * **`isMounted` Ref Guard**:
 * Prevents state updates (`setScanResult`, `setData`, etc.) from being called after the
 * component unmounts. Critical for async operations (`axios.post`, `setTimeout`) that may
 * resolve after navigation.
 *
 * **Scan Flow**:
 * 1. `startScanner()` → camera live feed in `#reader` div.
 * 2. `onScanSuccess()` → sets `scanResult` → calls `validateToken()`.
 * 3. `validateToken()` → POST to `qr.validate` → shows loan data or asset info.
 * 4. If `redirect_url` is in the response, auto-navigates via Inertia after 1.5s.
 * 5. On error, auto-resets after 3 seconds to allow re-scan.
 */
export default function Scanner() {
    const { toast } = useToast();
    const [scanResult, setScanResult] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<any>(null);
    const [permissionError, setPermissionError] = useState<string | null>(null);
    const [cameraReady, setCameraReady] = useState(false);

    // Refs for safe async handling
    const scannerRef = useRef<Html5Qrcode | null>(null);
    const isMounted = useRef(false);

    useEffect(() => {
        isMounted.current = true;

        // Initialize scanner instance once if element exists
        // We delay slightly to ensure the #reader div is rendered by React
        const initTimer = setTimeout(() => {
            const element = document.getElementById('reader');
            if (element && !scannerRef.current) {
                try {
                    scannerRef.current = new Html5Qrcode("reader", {
                        verbose: false,
                        formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE]
                    });
                } catch (e) {
                    console.error("Failed to init scanner instance", e);
                }
            }
        }, 100);

        return () => {
            isMounted.current = false;
            clearTimeout(initTimer);

            // MANUAL CLEANUP STRATEGY
            // React unmounts the DOM. Html5Qrcode methods (stop/clear) also try to modify DOM.
            // This causes "removeChild" race conditions.
            // Solution: Manually find the video stream and stop the tracks. Let React delete the DOM.
            try {
                // Selector matches video inside the reader div
                const videoElement = document.querySelector('#reader video') as HTMLVideoElement;
                if (videoElement && videoElement.srcObject) {
                    const stream = videoElement.srcObject as MediaStream;
                    const tracks = stream.getTracks();
                    tracks.forEach(track => track.stop());
                }
            } catch (e) {
                console.error("Manual camera stop failed", e);
            }

            // We do NOT call scannerRef.current.stop() or clear() here to avoid DOM conflicts.
            scannerRef.current = null;
        };
    }, []);

    const startScanner = async () => {
        if (scanResult) return;
        setPermissionError(null);
        setCameraReady(false);

        // Wait a bit for DOM to be sure
        if (!scannerRef.current) {
            const element = document.getElementById('reader');
            if (element) {
                try {
                    scannerRef.current = new Html5Qrcode("reader", {
                        verbose: false,
                        formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE]
                    });
                } catch (e) { /* ignore */ }
            } else {
                // retry once
                setTimeout(startScanner, 200);
                return;
            }
        }

        if (!scannerRef.current) return;

        try {
            // If already scanning, don't start
            if (scannerRef.current.isScanning) return;

            const config = { fps: 10, qrbox: { width: 250, height: 250 } };

            // Start scanning
            await scannerRef.current.start(
                { facingMode: "environment" },
                config,
                (decodedText, decodedResult) => {
                    // Success callback
                    if (isMounted.current) {
                        onScanSuccess(decodedText, decodedResult);
                    }
                },
                (errorMessage) => {
                    // Error callback (scanning...)
                    // Can ignore frequent 'QR code not found' errors
                }
            );

            if (isMounted.current) {
                setCameraReady(true);
            }

        } catch (err: any) {
            if (!isMounted.current) return;
            console.error("Error starting scanner:", err);
            setCameraReady(false);

            let errorMessage = "Gagal mengakses kamera.";
            if (err?.name === 'NotAllowedError' || err?.message?.includes('Permission denied')) {
                errorMessage = "Akses kamera ditolak. Mohon izinkan akses kamera di browser Anda.";
            } else if (err?.name === 'NotFoundError') {
                errorMessage = "Kamera tidak ditemukan pada perangkat ini.";
            } else if (err?.name === 'NotReadableError') {
                errorMessage = "Kamera sedang digunakan oleh aplikasi lain atau bermasalah.";
            } else if (location.protocol !== 'https:' && location.hostname !== 'localhost' && !location.hostname.includes('127.0.0.1')) {
                errorMessage = "Akses kamera memerlukan koneksi HTTPS (kecuali localhost).";
            }

            setPermissionError(errorMessage);
            toast({
                title: "Gagal Memulai Kamera",
                description: errorMessage,
                variant: "destructive"
            });
        }
    };

    function onScanSuccess(decodedText: string, decodedResult: any) {
        if (isMounted.current) {
            console.log(`Code matched = ${decodedText}`, decodedResult);
            setScanResult(decodedText);

            // Try to stop internally if meaningful, but wrap in try-catch
            if (scannerRef.current && scannerRef.current.isScanning) {
                scannerRef.current.stop().catch(() => { });
            }

            validateToken(decodedText);
        }
    }

    // Auto-start effect
    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (!scanResult) {
            timer = setTimeout(() => {
                if (isMounted.current) startScanner();
            }, 500);
        }
        return () => clearTimeout(timer);
    }, [scanResult]);

    const validateToken = async (token: string) => {
        setLoading(true);
        try {
            const response = await axios.post(route('qr.validate'), { token });
            if (!isMounted.current) return;

            setData(response.data);
            toast({
                title: "Scan Berhasil",
                description: response.data.message,
                variant: 'default',
            });

            if (response.data.redirect_url) {
                setTimeout(() => {
                    if (isMounted.current) router.visit(response.data.redirect_url);
                }, 1500);
            }

        } catch (error: any) {
            if (!isMounted.current) return;
            console.error("QR Validation Error Details:", error.response?.data); // Log full details
            toast({
                title: "Scan Gagal",
                description: error.response?.data?.message || "Validasi QR Code gagal.",
                variant: 'destructive',
            });
            // Auto-reset after delay
            setTimeout(() => {
                if (isMounted.current) {
                    handleReset();
                }
            }, 3000);
        } finally {
            if (isMounted.current) setLoading(false);
        }
    };

    const handleAction = () => {
        if (data?.action_url) {
            router.post(data.action_url, {}, {
                onSuccess: () => {
                    toast({ title: "Berhasil", description: "Aksi berhasil dilakukan." });
                    if (isMounted.current) {
                        handleReset();
                    }
                },
                onError: () => {
                    toast({ title: "Gagal", description: "Gagal melakukan aksi.", variant: 'destructive' });
                }
            });
        }
    };

    const handleReset = () => {
        setScanResult(null);
        setData(null);
        setPermissionError(null);
        // Effect will re-trigger startScanner
    };

    return (
        <AppLayout breadcrumbs={[{ title: 'Scan QR', href: '/qr/scan' }]}>
            <Head title="Scan QR Code" />
            <div className="flex flex-1 flex-col gap-6 p-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Scanner QR Code</h1>
                        <p className="text-muted-foreground">Scan untuk verifikasi barang, pengambilan, atau pengembalian.</p>
                    </div>
                </div>

                <Card className="max-w-xl mx-auto w-full">
                    <CardContent className="p-6">
                        {/* Scanner View */}
                        <div className={scanResult ? "hidden" : "block space-y-4"}>
                            {/* 
                                CRITICAL FIX: 
                                The Wrapper div handles the relative positioning and dimensions.
                                The #reader div must be EMPTY because Html5Qrcode takes full control of it.
                                React children (Loading state) must be SIBLINGS to #reader, not children.
                            */}
                            <div className="w-full overflow-hidden rounded-lg bg-black min-h-[300px] border relative">
                                <div id="reader" className="w-full h-full"></div>

                                {!cameraReady && !permissionError && (
                                    <div className="absolute inset-0 flex items-center justify-center text-white/50 pointer-events-none">
                                        <div className="text-center">
                                            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
                                            <p className="text-sm">Memuat Kamera...</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {permissionError ? (
                                <Alert variant="destructive">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertTitle>Error Kamera</AlertTitle>
                                    <AlertDescription>{permissionError}</AlertDescription>
                                    <div className="mt-2 flex gap-2">
                                        <Button onClick={() => window.location.reload()} variant="outline" className="w-full h-8">
                                            Muat Ulang
                                        </Button>
                                    </div>
                                </Alert>
                            ) : (
                                <p className="text-center text-sm text-muted-foreground">
                                    Arahkan kamera ke QR Code. Pastikan izin kamera diberikan.
                                </p>
                            )}

                            <Button variant="outline" onClick={handleReset} className="w-full">
                                <Camera className="mr-2 h-4 w-4" /> Restart Kamera
                            </Button>
                        </div>

                        {/* Result View */}
                        {scanResult && (
                            <div className="text-center space-y-6">
                                {loading && <Loader2 className="h-8 w-8 animate-spin mx-auto text-blue-500" />}

                                {data && (
                                    <div className="space-y-4">
                                        <div className="flex justify-center">
                                            <div className="p-3 bg-green-100 rounded-full">
                                                <CheckCircle2 className="h-8 w-8 text-green-600" />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <h3 className="text-xl font-semibold">{data.message}</h3>
                                            <p className="text-sm text-muted-foreground">
                                                Tipe: <span className="font-medium bg-slate-100 px-2 py-0.5 rounded uppercase">{data.type}</span>
                                            </p>
                                        </div>

                                        {data.type === 'sarpras' && (
                                            <div className="bg-slate-50 p-4 rounded-lg text-left text-sm space-y-2">
                                                <p><strong>Nama:</strong> {data.data.nama}</p>
                                                <p><strong>Kode:</strong> {data.data.kode}</p>
                                                <p><strong>Kondisi:</strong> {data.data.kondisi_saat_ini}</p>
                                            </div>
                                        )}

                                        {data.type === 'pickup' && (
                                            <div className="bg-blue-50 p-4 rounded-lg text-left text-sm space-y-2 border border-blue-100">
                                                <p><strong>Peminjam:</strong> {data.data.user?.name || 'Loading...'}</p>
                                                <p><strong>Kode Pinjam:</strong> {data.data.kode_peminjaman}</p>
                                                <Alert className="bg-white border-blue-200 mt-2">
                                                    <AlertTitle>Konfirmasi</AlertTitle>
                                                    <AlertDescription>Pastikan barang diserahkan sesuai jumlah.</AlertDescription>
                                                </Alert>
                                            </div>
                                        )}

                                        {data.action_url && (
                                            <Button onClick={handleAction} className="w-full mt-4" size="lg">
                                                Konfirmasi Penyerahan (Proses)
                                            </Button>
                                        )}

                                        {data.redirect_url && (
                                            <p className="text-sm text-blue-600 animate-pulse">
                                                Mengalihkan ke halaman proses...
                                            </p>
                                        )}

                                        <Button variant="ghost" onClick={handleReset} className="mt-4">
                                            Scan Lagi
                                        </Button>
                                    </div>
                                )}

                                {!loading && !data && (
                                    <div className="text-red-500">
                                        <AlertCircle className="h-8 w-8 mx-auto mb-2" />
                                        <p>Validasi Gagal. Silakan coba lagi.</p>
                                        <Button variant="secondary" onClick={handleReset} className="mt-4">
                                            Coba Lagi
                                        </Button>
                                    </div>
                                )}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
