import { Head, router } from "@inertiajs/react";
import { useState } from "react";
import AdminLayout from "@/layouts/admin-layout";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, Camera, QrCode, Upload } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { format } from "date-fns";

interface User {
    id: number;
    name: string;
}

interface Sarpras {
    id: number;
    nama: string;
    kode: string;
}

interface Lokasi {
    id: number;
    nama: string;
}

interface Peminjaman {
    id: number;
    kode_peminjaman: string;
    user: User;
    sarpras: Sarpras;
    lokasi_asal: Lokasi;
    jumlah: number;
    tgl_pinjam: string;
    tgl_kembali_rencana: string;
    status: string;
}

interface Props {
    activePeminjaman: Peminjaman[];
}

export default function PengembalianCreate({ activePeminjaman }: Props) {
    const [selectedPeminjaman, setSelectedPeminjaman] = useState<Peminjaman | null>(
        null
    );
    const [qrCode, setQrCode] = useState("");
    const [kondisiAlat, setKondisiAlat] = useState("");
    const [deskripsiKerusakan, setDeskripsiKerusakan] = useState("");
    const [foto, setFoto] = useState<File | null>(null);
    const [fotoPreview, setFotoPreview] = useState<string>("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleQRScan = async () => {
        if (!qrCode.trim()) return;

        try {
            const response = await fetch(route("pengembalian.scan-qr"), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-TOKEN": document
                        .querySelector('meta[name="csrf-token"]')
                        ?.getAttribute("content") || "",
                },
                body: JSON.stringify({ kode_peminjaman: qrCode }),
            });

            const data = await response.json();

            if (data.success) {
                const peminjaman = activePeminjaman.find(
                    (p) => p.kode_peminjaman === qrCode
                );
                if (peminjaman) {
                    setSelectedPeminjaman(peminjaman);
                }
            } else {
                alert(data.message || "Kode peminjaman tidak ditemukan");
            }
        } catch (error) {
            console.error("Error scanning QR:", error);
            alert("Gagal memindai QR code");
        }
    };

    const handleFotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFoto(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setFotoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedPeminjaman || !kondisiAlat) return;

        setIsSubmitting(true);

        const formData = new FormData();
        formData.append("peminjaman_id", selectedPeminjaman.id.toString());
        formData.append("kondisi_alat", kondisiAlat);
        if (deskripsiKerusakan) {
            formData.append("deskripsi_kerusakan", deskripsiKerusakan);
        }
        if (foto) {
            formData.append("foto", foto);
        }

        router.post(route("pengembalian.store"), formData, {
            forceFormData: true,
            onFinish: () => {
                setIsSubmitting(false);
            },
        });
    };

    const isFormValid = selectedPeminjaman && kondisiAlat;
    const needsDescription = kondisiAlat && kondisiAlat !== "baik";

    return (
        <AdminLayout>
            <Head title="Proses Pengembalian" />

            <div className="max-w-4xl mx-auto space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Proses Pengembalian</h1>
                    <p className="text-muted-foreground mt-2">
                        Proses pengembalian barang dengan pencatatan kondisi
                    </p>
                </div>

                {/* QR Scanner or Manual Selection */}
                <Card>
                    <CardHeader>
                        <CardTitle>Pilih Peminjaman</CardTitle>
                        <CardDescription>
                            Scan QR code atau pilih dari daftar peminjaman aktif
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* QR Input */}
                        <div className="flex gap-2">
                            <div className="flex-1">
                                <Label htmlFor="qr">Kode Peminjaman (dari QR)</Label>
                                <div className="flex gap-2">
                                    <Input
                                        id="qr"
                                        placeholder="PJM-20260129-0001"
                                        value={qrCode}
                                        onChange={(e) => setQrCode(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                handleQRScan();
                                            }
                                        }}
                                    />
                                    <Button onClick={handleQRScan}>
                                        <QrCode className="h-4 w-4 mr-2" />
                                        Scan
                                    </Button>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-background px-2 text-muted-foreground">
                                    Atau pilih manual
                                </span>
                            </div>
                        </div>

                        {/* Manual Selection */}
                        <div>
                            <Label>Peminjaman Aktif</Label>
                            <Select
                                value={selectedPeminjaman?.id.toString() || ""}
                                onValueChange={(value) => {
                                    const peminjaman = activePeminjaman.find(
                                        (p) => p.id.toString() === value
                                    );
                                    setSelectedPeminjaman(peminjaman || null);
                                }}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Pilih peminjaman..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {activePeminjaman.map((peminjaman) => (
                                        <SelectItem key={peminjaman.id} value={peminjaman.id.toString()}>
                                            {peminjaman.kode_peminjaman} - {peminjaman.user.name} -{" "}
                                            {peminjaman.sarpras.nama}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Selected Peminjaman Info */}
                        {selectedPeminjaman && (
                            <div className="bg-muted p-4 rounded-lg space-y-2">
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div>
                                        <span className="text-muted-foreground">Kode:</span>
                                        <p className="font-mono">{selectedPeminjaman.kode_peminjaman}</p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Peminjam:</span>
                                        <p className="font-medium">{selectedPeminjaman.user.name}</p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Barang:</span>
                                        <p className="font-medium">{selectedPeminjaman.sarpras.nama}</p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Jumlah:</span>
                                        <p className="font-medium">{selectedPeminjaman.jumlah}</p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Tgl Pinjam:</span>
                                        <p>
                                            {format(new Date(selectedPeminjaman.tgl_pinjam), "dd/MM/yyyy")}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Tgl Kembali (Rencana):</span>
                                        <p>
                                            {format(
                                                new Date(selectedPeminjaman.tgl_kembali_rencana),
                                                "dd/MM/yyyy"
                                            )}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Condition Form */}
                {selectedPeminjaman && (
                    <form onSubmit={handleSubmit}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Pencatatan Kondisi Barang</CardTitle>
                                <CardDescription>
                                    Periksa dan catat kondisi barang saat dikembalikan
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {/* Kondisi Dropdown */}
                                <div className="space-y-2">
                                    <Label htmlFor="kondisi">
                                        Kondisi Barang <span className="text-red-500">*</span>
                                    </Label>
                                    <Select value={kondisiAlat} onValueChange={setKondisiAlat}>
                                        <SelectTrigger id="kondisi">
                                            <SelectValue placeholder="Pilih kondisi..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="baik">✓ Baik</SelectItem>
                                            <SelectItem value="rusak_ringan">⚠ Rusak Ringan</SelectItem>
                                            <SelectItem value="rusak_berat">❌ Rusak Berat</SelectItem>
                                            <SelectItem value="hilang">❓ Hilang</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Warning for damaged condition */}
                                {needsDescription && (
                                    <Alert>
                                        <AlertCircle className="h-4 w-4" />
                                        <AlertDescription>
                                            Kondisi barang tidak baik. Harap berikan deskripsi kerusakan
                                            yang detail.
                                        </AlertDescription>
                                    </Alert>
                                )}

                                {/* Deskripsi Kerusakan */}
                                {needsDescription && (
                                    <div className="space-y-2">
                                        <Label htmlFor="deskripsi">
                                            Deskripsi Kerusakan <span className="text-red-500">*</span>
                                        </Label>
                                        <Textarea
                                            id="deskripsi"
                                            placeholder="Contoh: Layar retak di sudut kanan atas, tombol power tidak berfungsi"
                                            value={deskripsiKerusakan}
                                            onChange={(e) => setDeskripsiKerusakan(e.target.value)}
                                            rows={4}
                                            required={needsDescription}
                                        />
                                    </div>
                                )}

                                {/* Foto Upload */}
                                <div className="space-y-2">
                                    <Label htmlFor="foto">Foto Kondisi (Opsional)</Label>
                                    <div className="border-2 border-dashed rounded-lg p-6 text-center">
                                        {fotoPreview ? (
                                            <div className="space-y-4">
                                                <img
                                                    src={fotoPreview}
                                                    alt="Preview"
                                                    className="max-h-64 mx-auto rounded-lg"
                                                />
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    onClick={() => {
                                                        setFoto(null);
                                                        setFotoPreview("");
                                                    }}
                                                >
                                                    Hapus Foto
                                                </Button>
                                            </div>
                                        ) : (
                                            <div className="space-y-2">
                                                <Camera className="h-12 w-12 mx-auto text-muted-foreground" />
                                                <div>
                                                    <Label
                                                        htmlFor="foto"
                                                        className="cursor-pointer text-primary hover:underline"
                                                    >
                                                        Klik untuk upload foto
                                                    </Label>
                                                    <Input
                                                        id="foto"
                                                        type="file"
                                                        accept="image/*"
                                                        className="hidden"
                                                        onChange={handleFotoChange}
                                                    />
                                                </div>
                                                <p className="text-xs text-muted-foreground">
                                                    PNG, JPG hingga 5MB
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <div className="flex gap-3">
                                    <Button
                                        type="submit"
                                        disabled={!isFormValid || isSubmitting}
                                        className="flex-1"
                                    >
                                        {isSubmitting ? "Memproses..." : "Simpan Pengembalian"}
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => router.visit(route("pengembalian.index"))}
                                    >
                                        Batal
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </form>
                )}

                {activePeminjaman.length === 0 && (
                    <Card>
                        <CardContent className="py-12 text-center text-muted-foreground">
                            Tidak ada peminjaman aktif yang perlu dikembalikan
                        </CardContent>
                    </Card>
                )}
            </div>
        </AdminLayout>
    );
}
