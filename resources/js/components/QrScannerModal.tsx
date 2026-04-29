
import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode, Html5QrcodeSupportedFormats } from 'html5-qrcode';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, AlertCircle, Camera } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

/**
 * Props for the QrScannerModal component.
 */
interface QrScannerModalProps {
    /** Determines if the modal is currently visible */
    isOpen: boolean;
    /** Callback fired when the user closes the modal or a scan is successful */
    onClose: () => void;
    /** Callback fired when a QR code is successfully decoded */
    onScanSuccess: (decodedText: string) => void;
}

/**
 * A modal component that wraps `html5-qrcode` to provide a QR code scanning interface.
 * 
 * This component handles the complex lifecycle of the device camera, ensuring:
 * 1. The camera is only activated when the modal is fully opened.
 * 2. The video stream and hardware resources are forcefully cleaned up when closed.
 * 3. Graceful error handling for permission denials or missing hardware.
 */
export default function QrScannerModal({ isOpen, onClose, onScanSuccess }: QrScannerModalProps) {
    const [permissionError, setPermissionError] = useState<string | null>(null);
    const [cameraReady, setCameraReady] = useState(false);
    const scannerRef = useRef<Html5Qrcode | null>(null);
    const isMounted = useRef(false);

    useEffect(() => {
        isMounted.current = true;
        return () => {
            isMounted.current = false;
            stopScanner();
        };
    }, []);

    useEffect(() => {
        if (isOpen) {
            // Slight delay to allow Dialog animation to finish and DOM to be ready
            const timer = setTimeout(() => {
                startScanner();
            }, 300);
            return () => clearTimeout(timer);
        } else {
            stopScanner();
        }
    }, [isOpen]);

    const stopScanner = async () => {
        if (scannerRef.current && scannerRef.current.isScanning) {
            try {
                await scannerRef.current.stop();
                scannerRef.current.clear();
            } catch (err) {
                console.error("Failed to stop scanner", err);
            }
        }
        
        // --- Hard Hardware Cleanup ---
        // html5-qrcode sometimes fails to release the camera track properly.
        // This manual intervention ensures the green camera indicator light on laptops
        // turns off by iterating through the active media streams and stopping them.
        try {
            const videoElement = document.querySelector('#qr-reader video') as HTMLVideoElement;
            if (videoElement && videoElement.srcObject) {
                const stream = videoElement.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        } catch (e) {
            console.error("Manual camera cleanup failed", e);
        }
    };

    const startScanner = async () => {
        setPermissionError(null);
        setCameraReady(false);

        const element = document.getElementById('qr-reader');
        if (!element) return;

        // Cleanup existing instance if any
        if (scannerRef.current) {
            try {
                if (scannerRef.current.isScanning) {
                    await scannerRef.current.stop();
                }
                scannerRef.current.clear();
            } catch (e) { /* ignore */ }
        }

        try {
            scannerRef.current = new Html5Qrcode("qr-reader", {
                verbose: false,
                formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE]
            });

            await scannerRef.current.start(
                { facingMode: "environment" },
                { fps: 10, qrbox: { width: 250, height: 250 } },
                (decodedText) => {
                    if (isMounted.current) {
                        onScanSuccess(decodedText);
                        onClose(); // Close modal immediately on success
                    }
                },
                (errorMessage) => {
                    // ignore frequent errors during scanning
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
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Scan QR Code</DialogTitle>
                    <DialogDescription>
                        Arahkan kamera ke QR Code peminjaman.
                    </DialogDescription>
                </DialogHeader>

                <div className="flex flex-col items-center justify-center p-4">
                    <div className="w-full overflow-hidden rounded-lg bg-black min-h-[300px] border relative">
                        <div id="qr-reader" className="w-full h-full"></div>

                        {!cameraReady && !permissionError && isOpen && (
                            <div className="absolute inset-0 flex items-center justify-center text-white/50 pointer-events-none">
                                <div className="text-center">
                                    <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
                                    <p className="text-sm">Memuat Kamera...</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {permissionError && (
                        <Alert variant="destructive" className="mt-4">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>Error Kamera</AlertTitle>
                            <AlertDescription>{permissionError}</AlertDescription>
                            <Button variant="outline" size="sm" onClick={startScanner} className="mt-2 w-full">
                                Coba Lagi
                            </Button>
                        </Alert>
                    )}

                    <div className="mt-4 w-full">
                        <Button variant="secondary" onClick={onClose} className="w-full">
                            Batal
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
