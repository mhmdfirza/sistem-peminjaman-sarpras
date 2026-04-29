
import React from 'react';
import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { QRCodeSVG } from 'qrcode.react';

interface Props {
    token: string;
    type: string;
    reference_id: number;
}

export default function Show({ token, type, reference_id }: Props) {
    return (
        <AppLayout breadcrumbs={[{ title: 'QR Code', href: '#' }]}>
            <Head title={`QR Code - ${type}`} />
            <div className="flex flex-1 flex-col items-center justify-center p-4 min-h-[80vh]">
                <Card className="w-full max-w-md text-center">
                    <CardHeader>
                        <CardTitle className="capitalize">
                            QR Code {type === 'sarpras' ? 'Barang' : type === 'pickup' ? 'Pengambilan' : 'Pengembalian'}
                        </CardTitle>
                        <CardDescription>
                            Scan QR Code ini oleh petugas untuk verifikasi.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center space-y-6">
                        <div className="p-4 bg-white rounded-xl shadow-sm border">
                            <QRCodeSVG
                                value={token}
                                size={256}
                                level="H"
                                includeMargin={true}
                            />
                        </div>

                        <div className="space-y-2 text-sm text-slate-500">
                            <p>Tipe: <span className="font-medium text-slate-900 uppercase">{type}</span></p>
                            <p>ID Referensi: <span className="font-mono bg-slate-100 px-2 py-1 rounded">{reference_id}</span></p>

                            {type !== 'static' && (
                                <p className="text-xs text-orange-600 mt-4">
                                    * QR Code ini hanya berlaku untuk satu kali penggunaan.
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
