import { Head, router, usePage } from "@inertiajs/react";
import { useState, useEffect } from "react";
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
import QrScannerModal from "@/components/QrScannerModal";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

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

interface DetailPeminjaman {
    id: number;
    foto_bukti: string | null;
    kondisi_fisik: string;
    kelengkapan: any;
    catatan: string | null;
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
    units?: {
        id: number;
        peminjaman_id: number;
        sarpras_unit_id: number;
    }[];
    details?: DetailPeminjaman[];
}

interface Pengembalian {
    id: number;
    peminjaman: Peminjaman;
    tgl_pengembalian: string;
    kondisi_awal?: string;
    kondisi_saat_pengembalian: string;
    deskripsi_kerusakan?: string;
    foto_kondisi?: string;
    petugas?: User;
}

/**
 * Props received from `PengembalianController::create()`.
 */
interface Props {
    /** All active loans (status: on_loan or must_return) eligible for return processing */
    activePeminjaman: Peminjaman[];
}

/**
 * Return processing page for Petugas/Admin.
 *
 * **Selection Flow**: Petugas can identify a loan in two ways:
 * 1. **QR Scan** (preferred): Opens `QrScannerModal`, decodes token, sends POST to
 *    `pengembalian.scan-qr`, and loads the full loan record (including `details`) from the response.
 * 2. **Manual Selection**: Dropdown from the `activePeminjaman` prop list passed by the controller.
 *
 * **Kelengkapan Initialization** (`useEffect`):
 * When a loan is selected, the `kelengkapan` checklist from the pickup record (`details[0]`)
 * is cloned into `kelengkapanAkhir`. The data can be a plain string array (old format) or
 * an object array (new format) — both are normalized to `{ label, checked }` objects.
 * This ensures the return checklist always starts with the same state as pickup.
 *
 * **Form Submission**:
 * - Uses `FormData` (not JSON) to support file upload (`foto_bukti`).
 * - Builds a `unit_conditions[]` array mapping each allocated unit to a condition status,
 *   which the backend uses to update `SarprasUnit.kondisi` individually.
 * - Falls back to a dummy `unit_id=0` entry for legacy loans without explicit unit links.
 */
export default function PengembalianCreate({ activePeminjaman }: Props) {
    const { errors: inertiaErrors } = usePage().props as any;
    const { toast } = useToast();
    const [selectedPeminjaman, setSelectedPeminjaman] = useState<Peminjaman | null>(
        null
    );
    const [qrCode, setQrCode] = useState("");
    const [kondisiAlat, setKondisiAlat] = useState("");
    const [deskripsiKerusakan, setDeskripsiKerusakan] = useState("");
    const [foto, setFoto] = useState<File | null>(null);
    const [fotoPreview, setFotoPreview] = useState<string>("");

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isScannerOpen, setIsScannerOpen] = useState(false);
    const [kelengkapanAkhir, setKelengkapanAkhir] = useState<any[]>([]);

    // Initialize return kelengkapan from pickup details when a loan is selected.
    // Normalizes legacy string arrays and new object arrays into a unified format.
    useEffect(() => {
        if (selectedPeminjaman?.details?.[0]?.kelengkapan) {
            const initial = Array.isArray(selectedPeminjaman.details[0].kelengkapan)
                ? selectedPeminjaman.details[0].kelengkapan.map((item: any) => {
                    if (typeof item === 'string') {
                        return { label: item, checked: "1" };
                    }
                    return { ...item };
                })
                : [];
            setKelengkapanAkhir(initial);
        } else {
            setKelengkapanAkhir([]);
        }
    }, [selectedPeminjaman]);

    const handleQRScan = async (codeOverride?: string) => {
        const codeToDesc = codeOverride || qrCode;
        if (!codeToDesc.trim()) return;

        try {
            const response = await fetch(route("pengembalian.scan-qr"), {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "X-CSRF-TOKEN": document
                        .querySelector('meta[name="csrf-token"]')
                        ?.getAttribute("content") || "",
                },
                body: JSON.stringify({ token: codeToDesc }),
            });

            const data = await response.json();

            if (data.success) {
                // Use the fresh peminjaman data from the server, which includes details
                const peminjaman = data.peminjaman;

                if (peminjaman) {
                    setSelectedPeminjaman(peminjaman);
                    if (codeOverride) {
                        setQrCode(codeOverride);
                    }
                }
            } else {
                alert(data.message || "Kode peminjaman tidak ditemukan");
            }
        } catch (error) {
            console.error("Error scanning QR:", error);
            alert("Gagal memindai QR code");
        }
    };

    const onScanSuccess = (code: string) => {
        setQrCode(code);
        setIsScannerOpen(false);
        handleQRScan(code);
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

        // Build unit_conditions array for the backend
        if (selectedPeminjaman.units && selectedPeminjaman.units.length > 0) {
            selectedPeminjaman.units.forEach((u, idx) => {
                formData.append(`unit_conditions[${idx}][unit_id]`, u.sarpras_unit_id.toString());
                formData.append(`unit_conditions[${idx}][kondisi]`, kondisiAlat);
            });
        } else {
            // Fallback for loans without explicit unit links (unlikely but safe)
            formData.append("unit_conditions[0][unit_id]", "0");
            formData.append("unit_conditions[0][kondisi]", kondisiAlat);
        }

        if (kelengkapanAkhir.length > 0) {
            formData.append("kelengkapan_kembali", JSON.stringify(kelengkapanAkhir));
        }

        router.post(route("pengembalian.store"), formData, {
            forceFormData: true,
            onSuccess: () => {
                toast({
                    title: "Berhasil",
                    description: "Pengembalian berhasil diproses.",
                });
                router.visit(route("pengembalian.index"));
            },
            onError: (errors) => {
                const firstError = Object.values(errors)[0] as string;
                toast({
                    variant: "destructive",
                    title: "Gagal",
                    description: firstError || "Terjadi kesalahan saat menyimpan data.",
                });
            },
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

                {inertiaErrors.message && (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{inertiaErrors.message}</AlertDescription>
                    </Alert>
                )}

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
                                    <Button onClick={() => handleQRScan()}>
                                        <QrCode className="h-4 w-4 mr-2" />
                                        Cek
                                    </Button>
                                    <Button variant="secondary" onClick={() => setIsScannerOpen(true)}>
                                        <Camera className="h-4 w-4 mr-2" />
                                        Scan Kamera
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
                                            {selectedPeminjaman.tgl_pinjam ? format(new Date(selectedPeminjaman.tgl_pinjam), "dd/MM/yyyy") : "-"}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Tgl Kembali (Rencana):</span>
                                        <p>
                                            {selectedPeminjaman.tgl_kembali_rencana ? format(
                                                new Date(selectedPeminjaman.tgl_kembali_rencana),
                                                "dd/MM/yyyy"
                                            ) : "-"}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Condition Form */}
                {/* Split View for Comparison */}
                {selectedPeminjaman && (
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* LEFT SIDE: KONDISI AWAL */}
                        <Card className="h-fit">
                            <CardHeader className="bg-muted/50">
                                <CardTitle className="flex items-center gap-2">
                                    <Camera className="h-5 w-5" />
                                    Kondisi Awal (Saat Pengambilan)
                                </CardTitle>
                                <CardDescription>
                                    Data kondisi barang saat dipinjam
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="pt-6 space-y-6">
                                {selectedPeminjaman.details && selectedPeminjaman.details.length > 0 ? (
                                    <>
                                        <div className="aspect-video bg-muted rounded-lg overflow-hidden border">
                                            {selectedPeminjaman.details[0].foto_bukti ? (
                                                <img
                                                    src={`/storage/${selectedPeminjaman.details[0].foto_bukti}`}
                                                    alt="Kondisi Awal"
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                                                    <Camera className="h-12 w-12 mb-2 opacity-50" />
                                                    <p>Tidak ada foto awal</p>
                                                </div>
                                            )}
                                        </div>

                                        <div className="grid gap-4">
                                            <div className="p-3 bg-muted rounded-md">
                                                <Label className="text-xs text-muted-foreground uppercase">Kondisi Fisik</Label>
                                                <p className="font-medium mt-1 capitalize">
                                                    {selectedPeminjaman.details[0].kondisi_fisik || "-"}
                                                </p>
                                            </div>

                                            <div className="p-3 bg-muted rounded-md">
                                                <Label className="text-xs text-muted-foreground uppercase">Catatan Awal</Label>
                                                <p className="text-sm mt-1 whitespace-pre-wrap">
                                                    {selectedPeminjaman.details[0].catatan || "Tidak ada catatan"}
                                                </p>
                                            </div>

                                            {selectedPeminjaman.details[0].kelengkapan && (
                                                <div className="p-3 bg-muted rounded-md space-y-3">
                                                    <Label className="text-xs text-muted-foreground uppercase">Kelengkapan</Label>
                                                    <div className="grid gap-2">
                                                        {Array.isArray(selectedPeminjaman.details[0].kelengkapan) &&
                                                            selectedPeminjaman.details[0].kelengkapan.map((item: any, idx: number) => {
                                                                // Handle both string array and object array (for JSON data)
                                                                let label = "";
                                                                let isChecked = true;

                                                                if (typeof item === 'string') {
                                                                    label = item;
                                                                } else if (item && typeof item === 'object') {
                                                                    label = item.label || "";
                                                                    isChecked = item.checked === "1" || item.checked === true;
                                                                }

                                                                if (!label) return null;

                                                                return (
                                                                    <div key={idx} className="flex items-center space-x-2">
                                                                        <Checkbox
                                                                            id={`item-${idx}`}
                                                                            checked={isChecked}
                                                                            disabled
                                                                        />
                                                                        <label
                                                                            htmlFor={`item-${idx}`}
                                                                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                                        >
                                                                            {label}
                                                                        </label>
                                                                    </div>
                                                                );
                                                            })
                                                        }
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </>
                                ) : (
                                    <div className="text-center py-12 text-muted-foreground">
                                        Data kondisi awal tidak tersedia.
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        {/* RIGHT SIDE: FORM PENGEMBALIAN */}
                        <form onSubmit={handleSubmit}>
                            <Card className="h-full border-blue-200 shadow-sm">
                                <CardHeader className="bg-blue-50/50">
                                    <CardTitle className="text-blue-700 flex items-center gap-2">
                                        <Upload className="h-5 w-5" />
                                        Kondisi Akhir (Saat Pengembalian)
                                    </CardTitle>
                                    <CardDescription>
                                        Periksa dan catat kondisi barang saat dikembalikan
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="pt-6 space-y-6">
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

                                    {/* Kelengkapan Form */}
                                    {kelengkapanAkhir.length > 0 && (
                                        <div className="space-y-3">
                                            <Label>Kelengkapan Barang (Saat Pengembalian)</Label>
                                            <div className="grid gap-3 p-3 border rounded-lg bg-muted/30">
                                                {kelengkapanAkhir.map((item, idx) => (
                                                    <div key={idx} className="flex items-center space-x-2">
                                                        <Checkbox
                                                            id={`ret-item-${idx}`}
                                                            checked={item.checked === "1" || item.checked === true}
                                                            onCheckedChange={(checked) => {
                                                                const newKelengkapan = [...kelengkapanAkhir];
                                                                newKelengkapan[idx] = {
                                                                    ...newKelengkapan[idx],
                                                                    checked: checked ? "1" : "0"
                                                                };
                                                                setKelengkapanAkhir(newKelengkapan);
                                                            }}
                                                        />
                                                        <label
                                                            htmlFor={`ret-item-${idx}`}
                                                            className="text-sm font-medium leading-none cursor-pointer"
                                                        >
                                                            {item.label}
                                                        </label>
                                                    </div>
                                                ))}
                                            </div>
                                            <p className="text-xs text-muted-foreground">
                                                Kosongkan jika ada perlengkapan yang tidak dikembalikan/hilang.
                                            </p>
                                        </div>
                                    )}

                                    {/* Warning for damaged condition */}
                                    {needsDescription && (
                                        <Alert variant="destructive">
                                            <AlertCircle className="h-4 w-4" />
                                            <AlertDescription>
                                                Kondisi barang tidak baik / hilang. Harap berikan deskripsi detail.
                                            </AlertDescription>
                                        </Alert>
                                    )}

                                    {/* Deskripsi Kerusakan */}
                                    <div className="space-y-2">
                                        <Label htmlFor="deskripsi">
                                            Catatan / Deskripsi {needsDescription && <span className="text-red-500">*</span>}
                                        </Label>
                                        <Textarea
                                            id="deskripsi"
                                            placeholder="Berikan catatan tentang kondisi barang..."
                                            value={deskripsiKerusakan}
                                            onChange={(e) => setDeskripsiKerusakan(e.target.value)}
                                            rows={4}
                                            required={needsDescription}
                                        />
                                    </div>

                                    {/* Foto Upload */}
                                    <div className="space-y-2">
                                        <Label htmlFor="foto">Foto Bukti Pengembalian <span className="text-red-500">*</span></Label>
                                        <div className="border-2 border-dashed rounded-lg p-6 text-center hover:bg-muted/50 transition-colors">
                                            {fotoPreview ? (
                                                <div className="space-y-4">
                                                    <img
                                                        src={fotoPreview}
                                                        alt="Preview"
                                                        className="max-h-48 mx-auto rounded-lg shadow-sm"
                                                    />
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="sm"
                                                        className="text-destructive hover:text-destructive"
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
                                                    <Camera className="h-12 w-12 mx-auto text-muted-foreground/50" />
                                                    <div>
                                                        <Label
                                                            htmlFor="foto"
                                                            className="cursor-pointer text-primary hover:underline font-medium"
                                                        >
                                                            Klik untuk upload foto
                                                        </Label>
                                                        <Input
                                                            id="foto"
                                                            type="file"
                                                            accept="image/*"
                                                            className="hidden"
                                                            onChange={handleFotoChange}
                                                        // required // Make required as per request
                                                        />
                                                    </div>
                                                    <p className="text-xs text-muted-foreground">
                                                        Wajib upload foto kondisi saat kembali
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Submit Button */}
                                    <div className="flex gap-3 pt-4">
                                        <Button
                                            type="submit"
                                            disabled={!isFormValid || isSubmitting}
                                            className="flex-1"
                                            size="lg"
                                        >
                                            {isSubmitting ? "Memproses..." : "Simpan Pengembalian"}
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="lg"
                                            onClick={() => router.visit(route("pengembalian.index"))}
                                        >
                                            Batal
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </form>
                    </div>
                )}

                {activePeminjaman.length === 0 && (
                    <Card>
                        <CardContent className="py-12 text-center text-muted-foreground">
                            Tidak ada peminjaman aktif yang perlu dikembalikan
                        </CardContent>
                    </Card>
                )}
            </div>
            {/* QR Scanner Modal */}
            <QrScannerModal
                isOpen={isScannerOpen}
                onClose={() => setIsScannerOpen(false)}
                onScanSuccess={onScanSuccess}
            />
        </AdminLayout>
    );
}
