import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { ArrowLeft, Loader2, Calendar as CalendarIcon, AlertCircle } from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import InputError from '@/components/input-error';
import { Calendar } from '@/components/ui/calendar';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { format, isSameDay, parseISO, startOfDay, addMonths } from 'date-fns';
import { id as localeId } from 'date-fns/locale';
import axios from 'axios';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface Departemen {
    id: number;
    nama_departemen: string;
}

interface Lokasi {
    id: number;
    nama_lokasi: string;
    departemen_id: number;
}

interface Sarpras {
    id: number;
    nama: string;
    merk?: string | null;
    jumlah_stok: number;
    lokasi_id: number;
    category_id: number;
    lokasi?: {
        id: number;
        nama_lokasi: string;
        departemen?: {
            id: number;
            nama_departemen: string;
        };
    };
}

/**
 * Props received from `UserPeminjamanController::create()` via Inertia.
 */
interface Props {
    /** All available sarpras items (with location and department eager-loaded) */
    sarpras: Sarpras[];
    /** All departments for the cascading filter UI */
    departemen: Departemen[];
    /** All locations for the optional sub-filter within a department */
    lokasi: Lokasi[];
}

/**
 * Loan request form for end users (students and teachers).
 *
 * **Cascading Filter Logic**:
 * Selecting a department filters `lokasi` and `sarpras` via `useMemo`, giving an instant
 * client-side narrowing without network calls. Selecting a location further narrows `sarpras`.
 * Changing department resets the downstream selections (location and item) to avoid stale state.
 *
 * **Availability Calendar** (two-layer validation):
 * 1. When an item is selected, fetches a set of `unavailable_dates` from the backend via
 *    `POST /peminjaman/{id}/check-availability-dates`.
 * 2. The calendar then visually disables past dates, weekends, and all unavailable dates.
 * 3. When the user selects a date range, a frontend check scans the `unavailableDates` array
 *    for any overlap. If found, an error is shown immediately without a backend round-trip.
 * 4. For items with `jumlah_stok > 1`, an additional POST to `peminjaman.check-availability`
 *    is sent to verify that enough stock is available for the requested quantity and period.
 *    This handles cases where the item can have multiple simultaneous loans.
 *
 * **Form Submission**:
 * Uses Inertia `post()` (not `FormData`) since no file upload is needed.
 * The `availabilityError` state blocks submission at the UI level to prevent the form from
 * being submitted with known date conflicts.
 */
export default function CreateLoan({ sarpras: allSarpras, departemen, lokasi }: Props) {
    const [selectedDepartemen, setSelectedDepartemen] = useState<string>('');
    const [selectedLokasi, setSelectedLokasi] = useState<string>('');
    const [unavailableDates, setUnavailableDates] = useState<Date[]>([]);
    const [isLoadingDates, setIsLoadingDates] = useState(false);
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    const [availabilityError, setAvailabilityError] = useState<string | null>(null);

    const { data, setData, post, processing, errors, setError, clearErrors } = useForm({
        sarpras_id: '',
        jumlah: 1,
        tgl_pinjam: new Date().toISOString().split('T')[0],
        tgl_kembali_rencana: '',
        tujuan_peminjaman: '',
    });

    // Filter lokasi by selected departemen
    const filteredLokasi = useMemo(() => {
        if (!selectedDepartemen) return lokasi;
        return lokasi.filter(loc => String(loc.departemen_id) === selectedDepartemen);
    }, [selectedDepartemen, lokasi]);

    // Filter sarpras by selected departemen and/or lokasi
    const filteredSarpras = useMemo(() => {
        let filtered = allSarpras;

        if (selectedDepartemen) {
            filtered = filtered.filter(
                item => item.lokasi?.departemen?.id === Number(selectedDepartemen)
            );
        }

        if (selectedLokasi) {
            filtered = filtered.filter(
                item => String(item.lokasi_id) === selectedLokasi
            );
        }

        return filtered;
    }, [selectedDepartemen, selectedLokasi, allSarpras]);

    const selectedItem = allSarpras.find(s => s.id.toString() === data.sarpras_id);

    // Fetch unavailable dates
    useEffect(() => {
        if (data.sarpras_id) {
            setIsLoadingDates(true);
            const today = new Date();
            try {
                axios.post(`/peminjaman/${data.sarpras_id}/check-availability-dates`, {
                    month: today.getMonth() + 1,
                    year: today.getFullYear(),
                })
                    .then(response => {
                        if (response.data && Array.isArray(response.data.unavailable_dates)) {
                            const dates = response.data.unavailable_dates.map((d: string) => startOfDay(parseISO(d)));
                            setUnavailableDates(dates);
                            setAvailabilityError(null);
                        }
                    })
                    .catch(err => {
                        console.error("Failed to fetch dates", err);
                        setUnavailableDates([]);
                    })
                    .finally(() => {
                        setIsLoadingDates(false);
                    });
            } catch (err) {
                console.error("Error in useEffect:", err);
                setIsLoadingDates(false);
            }
        } else {
            setUnavailableDates([]);
        }
    }, [data.sarpras_id]);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        // Final frontend check
        if (availabilityError) return;

        post(route('peminjaman.store'), {
            onError: (err) => {
                // If backend returns specific availability error
                if (err.message) {
                    setAvailabilityError(err.message);
                }
            }
        });
    };

    const handleDateSelect = (date: Date | undefined) => {
        if (!date) return;

        // Reset time to avoid timezone issues
        const selectedDate = startOfDay(date);
        const dateString = format(selectedDate, 'yyyy-MM-dd');

        // Allow changing start date (tgl_pinjam) logic?
        // Let's assume this picker sets the *Start Date* or *Single Date* for now?
        // Wait, requirements say "Rentang tanggal".
        // Let's keep it simple: Two inputs, but we validate the range.

        // Currently we are setting `tgl_pinjam`.
        setData('tgl_pinjam', dateString);

        // If start date is after end date, reset end date
        if (data.tgl_kembali_rencana && selectedDate > startOfDay(parseISO(data.tgl_kembali_rencana))) {
            setData('tgl_kembali_rencana', '');
        }

        setIsCalendarOpen(false);
    };

    // Check availability for a range
    useEffect(() => {
        if (data.sarpras_id && data.tgl_pinjam && data.tgl_kembali_rencana) {
            // Check if any date in range is unavailable
            const start = startOfDay(parseISO(data.tgl_pinjam));
            const end = startOfDay(parseISO(data.tgl_kembali_rencana));

            if (end < start) {
                setAvailabilityError("Tanggal kembali tidak boleh sebelum tanggal pinjam.");
                return;
            }

            const hasOverlap = unavailableDates.some(unavailable => {
                return unavailable >= start && unavailable <= end;
            });

            if (hasOverlap) {
                setAvailabilityError("Terdapat tanggal yang tidak tersedia dalam rentang yang dipilih.");
                setError('tgl_pinjam', 'Tanggal bentrok');
                setError('tgl_kembali_rencana', 'Tanggal bentrok');
            } else {
                setAvailabilityError(null);
                clearErrors('tgl_pinjam');
                clearErrors('tgl_kembali_rencana');

                // Optional: Backend double check for partial quantities (if stock > 1)
                if (selectedItem && selectedItem.jumlah_stok > 1) {
                    axios.post(route('peminjaman.check-availability'), {
                        sarpras_id: data.sarpras_id,
                        tgl_pinjam: data.tgl_pinjam,
                        tgl_kembali_rencana: data.tgl_kembali_rencana,
                        jumlah: data.jumlah
                    })
                        .then(res => {
                            if (res.data && !res.data.available) {
                                setAvailabilityError(res.data.message || "Barang tidak tersedia untuk periode ini.");
                            }
                        })
                        .catch(err => {
                            console.error("Failed to check availability", err);
                        });
                }
            }
        }
    }, [data.sarpras_id, data.tgl_pinjam, data.tgl_kembali_rencana, data.jumlah, unavailableDates]);


    return (
        <AppLayout breadcrumbs={[
            { title: 'Peminjaman', href: route('peminjaman.index') },
            { title: 'Ajukan Baru', href: '#' },
        ]}>
            <Head title="Ajukan Peminjaman" />

            <div className="flex flex-1 flex-col gap-6 p-4 max-w-2xl mx-auto w-full">
                <div className="flex items-center gap-4">
                    <Link href={route('peminjaman.index')}>
                        <Button variant="outline" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Ajukan Peminjaman</h1>
                        <p className="text-muted-foreground">Isi formulir untuk meminjam sarana & prasarana.</p>
                    </div>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Formulir Peminjaman</CardTitle>
                        <CardDescription>
                            Lengkapi semua informasi di bawah untuk mengajukan peminjaman
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-6">

                            {/* Global Error Alert */}
                            {(availabilityError || (errors as any).message) && (
                                <Alert variant="destructive">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertTitle>Tidak Tersedia</AlertTitle>
                                    <AlertDescription>
                                        {availabilityError || (errors as any).message}
                                    </AlertDescription>
                                </Alert>
                            )}

                            {/* 1. Pilih Departemen */}
                            <div className="space-y-2">
                                <Label htmlFor="departemen">
                                    1. Pilih Departemen <span className="text-destructive">*</span>
                                </Label>
                                <Select
                                    value={selectedDepartemen}
                                    onValueChange={(value) => {
                                        setSelectedDepartemen(value);
                                        setSelectedLokasi('');
                                        setData('sarpras_id', '');
                                        setUnavailableDates([]);
                                    }}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Pilih Departemen" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {departemen.map((dept) => (
                                            <SelectItem key={dept.id} value={String(dept.id)}>
                                                {dept.nama_departemen}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            {/* Filter Lokasi (Optional) */}
                            {selectedDepartemen && (
                                <div className="space-y-2">
                                    <Label htmlFor="lokasi">
                                        Filter Lokasi (Opsional)
                                    </Label>
                                    <Select
                                        value={selectedLokasi}
                                        onValueChange={(value) => {
                                            setSelectedLokasi(value === "all" ? "" : value);
                                            setData('sarpras_id', '');
                                            setUnavailableDates([]);
                                        }}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Semua Lokasi" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">Semua Lokasi</SelectItem>
                                            {filteredLokasi.map((loc) => (
                                                <SelectItem key={loc.id} value={String(loc.id)}>
                                                    {loc.nama_lokasi}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}

                            {/* 2. Pilih Barang */}
                            <div className="space-y-2">
                                <Label htmlFor="sarpras">
                                    2. Pilih Barang <span className="text-destructive">*</span>
                                </Label>
                                <Select
                                    onValueChange={(val) => {
                                        setData('sarpras_id', val);
                                        // Trigger fetch in useEffect
                                    }}
                                    value={data.sarpras_id}
                                    disabled={!selectedDepartemen}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder={
                                            !selectedDepartemen
                                                ? "Pilih departemen terlebih dahulu"
                                                : filteredSarpras.length === 0
                                                    ? "Tidak ada barang tersedia"
                                                    : "Pilih barang..."
                                        } />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {filteredSarpras.map((item) => (
                                            <SelectItem key={item.id} value={item.id.toString()}>
                                                {item.nama}
                                                {item.merk && ` (${item.merk})`} - Total Stok: {item.jumlah_stok}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {selectedItem && (
                                    <p className="text-sm text-muted-foreground">
                                        Total unit milik sekolah: <strong>{selectedItem.jumlah_stok}</strong>
                                    </p>
                                )}
                                <InputError message={errors.sarpras_id} />
                            </div>

                            {/* Jumlah */}
                            {selectedItem && (
                                <div className="space-y-2">
                                    <Label htmlFor="jumlah">Jumlah <span className="text-destructive">*</span></Label>
                                    <Input
                                        id="jumlah"
                                        type="number"
                                        min="1"
                                        max={selectedItem.jumlah_stok}
                                        value={data.jumlah}
                                        onChange={(e) => setData('jumlah', parseInt(e.target.value))}
                                    />
                                    <InputError message={errors.jumlah} />
                                </div>
                            )}

                            {/* 3. Tanggal Pinjam - Custom Calendar Picker */}
                            <div className="space-y-2">
                                <Label>3. Tanggal Pinjam <span className="text-destructive">*</span></Label>
                                <Dialog open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                                    <DialogTrigger asChild>
                                        <Button
                                            variant={"outline"}
                                            className={cn(
                                                "w-full justify-start text-left font-normal",
                                                !data.tgl_pinjam && "text-muted-foreground"
                                            )}
                                            disabled={!data.sarpras_id || isLoadingDates}
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {data.tgl_pinjam ? format(parseISO(data.tgl_pinjam), "PPP", { locale: localeId }) : <span>Pilih tanggal mulai</span>}
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="w-auto p-0">
                                        <DialogHeader className="p-4 pb-0">
                                            <DialogTitle>Pilih Tanggal Mulai</DialogTitle>
                                        </DialogHeader>
                                        <div className="p-4">
                                            <Calendar
                                                mode="single"
                                                selected={data.tgl_pinjam ? parseISO(data.tgl_pinjam) : undefined}
                                                onSelect={(date) => {
                                                    if (date) handleDateSelect(date);
                                                }}
                                                disabled={(date) => {
                                                    // Disable past dates
                                                    if (date < startOfDay(new Date())) return true;
                                                    // Disable weekends
                                                    if (date.getDay() === 0 || date.getDay() === 6) return true;
                                                    // Disable unavailable dates
                                                    return unavailableDates.some(unavailable => isSameDay(date, unavailable));
                                                }}
                                                initialFocus
                                            />
                                            <div className="px-4 pb-4 flex items-center gap-2 text-sm text-muted-foreground">
                                                <div className="w-3 h-3 rounded-full bg-muted-foreground opacity-50"></div>
                                                <span>Tidak tersedia / Penuh</span>
                                            </div>
                                        </div>
                                    </DialogContent>
                                </Dialog>
                                {isLoadingDates && <p className="text-xs text-muted-foreground animate-pulse">Memeriksa ketersediaan...</p>}
                                <InputError message={errors.tgl_pinjam} />
                            </div>

                            {/* 4. Rencana Kembali */}
                            <div className="space-y-2">
                                <Label htmlFor="tgl_kembali">
                                    4. Rencana Kembali <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id="tgl_kembali"
                                    type="date"
                                    value={data.tgl_kembali_rencana}
                                    onChange={(e) => setData('tgl_kembali_rencana', e.target.value)}
                                    min={data.tgl_pinjam || new Date().toISOString().split('T')[0]}
                                    disabled={!data.tgl_pinjam}
                                />
                                <p className="text-xs text-muted-foreground">
                                    Pastikan tanggal kembali tidak bertabrakan dengan jadwal lain.
                                </p>
                                <InputError message={errors.tgl_kembali_rencana} />
                            </div>

                            {/* 5. Tujuan */}
                            <div className="space-y-2">
                                <Label htmlFor="tujuan">
                                    5. Tujuan Peminjaman <span className="text-destructive">*</span>
                                </Label>
                                <Textarea
                                    id="tujuan"
                                    placeholder="Contoh: Untuk kegiatan presentasi kelas X RPL 1"
                                    value={data.tujuan_peminjaman}
                                    onChange={(e) => setData('tujuan_peminjaman', e.target.value)}
                                    rows={4}
                                />
                                <InputError message={errors.tujuan_peminjaman} />
                            </div>

                            {/* Submit */}
                            <div className="pt-4">
                                <Button type="submit" className="w-full" disabled={processing || !data.sarpras_id || !!availabilityError}>
                                    {processing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Kirim Pengajuan
                                </Button>
                            </div>

                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
