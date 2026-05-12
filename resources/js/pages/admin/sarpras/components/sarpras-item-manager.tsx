import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogDescription,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useForm, router } from '@inertiajs/react';
import { Edit, Plus, Trash2, RotateCcw, Image as ImageIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import axios from 'axios';
import InputError from '@/components/input-error';
import { QRCodeSVG } from 'qrcode.react';
import { useConfirmation } from '@/context/confirmation-context';

interface SarprasItem {
    id: number;
    kode_inventaris: string;
    kondisi: 'baik' | 'rusak_ringan' | 'rusak_berat';
    image: string | null;
    tanggal_maintenance: string | null;
    deleted_at: string | null;
}

interface Props {
    sarprasId: number;
}

export default function SarprasItemManager({ sarprasId }: Props) {
    const { toast } = useToast();
    const [items, setItems] = useState<SarprasItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState<'active' | 'deleted'>('active');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<SarprasItem | null>(null);
    const [selectedItems, setSelectedItems] = useState<number[]>([]);
    // const { confirm } = useConfirmation(); // Using window.confirm for now as simpler

    // ... (rest of main component state)

    const fetchItems = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`/sarpras/${sarprasId}/items`, {
                params: { status: filterStatus }
            });
            setItems(response.data.items);
        } catch (error) {
            console.error("Failed to fetch items", error);
            toast({ variant: "destructive", title: "Error", description: "Gagal memuat data item." });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, [sarprasId, filterStatus]);

    // ... (rest of effects and delete/restore)

    // In the return table map
    // item.kode_inventaris -> item.kode
    // item.kondisi -> item.kondisi_saat_ini

    const handleDelete = (id: number) => {
        if (!confirm('Hapus item ini?')) return;
        router.delete(`/sarpras/items/${id}`, {
            onSuccess: () => {
                toast({ title: "Berhasil", description: "Item dihapus (soft delete)." });
                fetchItems();
            },
            preserveScroll: true
        });
    };

    const handleRestore = (id: number) => {
        router.post(`/sarpras/items/${id}/restore`, {}, {
            onSuccess: () => {
                toast({ title: "Berhasil", description: "Item dipulihkan." });
                fetchItems();
            },
            preserveScroll: true
        });
    };

    const handleBulkAction = async (action: string) => {
        if (!confirm('Apakah Anda yakin ingin melakukan tindakan massal ini?')) return;

        let url = '';
        let data: any = { unit_ids: selectedItems, confirmed: true };

        if (action === 'delete') {
            url = route('sarpras.items.bulk-delete');
        } else if (action.startsWith('condition_')) {
            url = route('sarpras.items.bulk-update');
            data.action = 'condition';
            data.value = action.replace('condition_', '');
        }

        router.post(url, data, {
            onSuccess: () => {
                toast({ title: "Berhasil", description: "Tindakan massal berhasil." });
                fetchItems();
                setSelectedItems([]);
            },
            onError: (err) => {
                console.error(err);
                toast({ variant: "destructive", title: "Error", description: "Gagal melakukan tindakan." });
            },
            preserveScroll: true
        });
    };

    return (
        <div className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
            {/* Header ... */}
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Daftar Unit Fisik</h3>
                <div className="flex items-center gap-2">
                    {selectedItems.length > 0 && (
                        <div className="flex items-center gap-2 mr-2">
                            <Select onValueChange={(val) => handleBulkAction(val)}>
                                <SelectTrigger className="w-[140px] h-8 text-xs bg-slate-100 border-slate-300">
                                    <SelectValue placeholder={`Action (${selectedItems.length})`} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="delete">Hapus Terpilih</SelectItem>
                                    <SelectItem value="condition_baik">Set Kondisi: Baik</SelectItem>
                                    <SelectItem value="condition_rusak_ringan">Set: Rusak Ringan</SelectItem>
                                    <SelectItem value="condition_rusak_berat">Set: Rusak Berat</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    )}
                    <Select value={filterStatus} onValueChange={(v: any) => setFilterStatus(v)}>
                        <SelectTrigger className="w-[120px] h-8 text-xs">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="active">Aktif</SelectItem>
                            <SelectItem value="deleted">Terhapus</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button size="sm" onClick={() => { setEditingItem(null); setIsModalOpen(true); }}>
                        <Plus className="mr-2 h-3 w-3" /> Tambah Unit
                    </Button>
                </div>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[40px]">
                                <input
                                    type="checkbox"
                                    className="rounded border-gray-300 text-primary shadow-sm focus:ring-primary"
                                    checked={items.length > 0 && selectedItems.length === items.length}
                                    onChange={(e) => {
                                        if (e.target.checked) {
                                            setSelectedItems(items.map(i => i.id));
                                        } else {
                                            setSelectedItems([]);
                                        }
                                    }}
                                />
                            </TableHead>
                            <TableHead>Kode Inventaris</TableHead>
                            <TableHead>QR Code</TableHead>
                            <TableHead>Kondisi</TableHead>
                            <TableHead>Jadwal Maintenance</TableHead>
                            <TableHead>Foto</TableHead>
                            <TableHead className="text-right">Aksi</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow><TableCell colSpan={6} className="text-center py-4">Memuat data...</TableCell></TableRow>
                        ) : items.length === 0 ? (
                            <TableRow><TableCell colSpan={6} className="text-center py-4 text-muted-foreground">Tidak ada item ditemukan.</TableCell></TableRow>
                        ) : (
                            items.map(item => (
                                <TableRow key={item.id} className={item.deleted_at ? 'opacity-60 bg-red-50' : ''}>
                                    <TableCell>
                                        <input
                                            type="checkbox"
                                            className="rounded border-gray-300 text-primary shadow-sm focus:ring-primary"
                                            checked={selectedItems.includes(item.id)}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    setSelectedItems(prev => [...prev, item.id]);
                                                } else {
                                                    setSelectedItems(prev => prev.filter(id => id !== item.id));
                                                }
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell className="font-mono font-medium">{item.kode_inventaris}</TableCell>
                                    <TableCell>
                                        <div className="bg-white p-1 inline-block rounded border">
                                            <QRCodeSVG value={item.kode_inventaris} size={48} />
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            item.kondisi === 'baik' ? 'default' :
                                                item.kondisi === 'rusak_ringan' ? 'secondary' : 'destructive'
                                        }>
                                            {item.kondisi === 'baik' ? 'Baik' :
                                                item.kondisi === 'rusak_ringan' ? 'Rusak Ringan' : 'Rusak Berat'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-xs">
                                        {item.tanggal_maintenance ? new Date(item.tanggal_maintenance).toLocaleDateString() : '-'}
                                    </TableCell>
                                    <TableCell>
                                        {item.image ? (
                                            <a href={`/storage/${item.image}`} target="_blank" className="text-blue-600 hover:underline flex items-center gap-1 text-xs">
                                                <ImageIcon className="h-3 w-3" /> Lihat
                                            </a>
                                        ) : <span className="text-xs text-muted-foreground">-</span>}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {item.deleted_at ? (
                                            <Button size="icon" variant="ghost" className="h-6 w-6 text-green-600" onClick={() => handleRestore(item.id)}>
                                                <RotateCcw className="h-3 w-3" />
                                            </Button>
                                        ) : (
                                            <div className="flex justify-end gap-1">
                                                <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => { setEditingItem(item); setIsModalOpen(true); }}>
                                                    <Edit className="h-3 w-3" />
                                                </Button>
                                                <Button size="icon" variant="ghost" className="h-6 w-6 text-red-600" onClick={() => handleDelete(item.id)}>
                                                    <Trash2 className="h-3 w-3" />
                                                </Button>
                                            </div>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            <ItemFormModal
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); fetchItems(); }}
                sarprasId={sarprasId}
                item={editingItem}
            />
        </div>
    );
}

function ItemFormModal({ isOpen, onClose, sarprasId, item }: { isOpen: boolean, onClose: () => void, sarprasId: number, item?: SarprasItem | null }) {
    const isEdit = !!item;
    // Map 'kode' -> 'kode_inventaris' for the form, or rename form fields.
    // The Controller expects 'kode_inventaris' and 'kondisi'.
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        kode_inventaris: '',
        kondisi: 'baik',
        tanggal_maintenance: '',
        // image removed
    });

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [generatingCode, setGeneratingCode] = useState(false);

    const fetchNextCode = async () => {
        if (isEdit) return; // Don't overwrite on edit
        setGeneratingCode(true);
        try {
            const response = await axios.get(route('sarpras.items.next-code', sarprasId));
            setData('kode_inventaris', response.data.next_code);
        } catch (error) {
            console.error("Failed to generate code", error);
        } finally {
            setGeneratingCode(false);
        }
    };

    // Reset form when modal opens
    useEffect(() => {
        if (isOpen) {
            if (item) {
                setData({
                    kode_inventaris: item.kode_inventaris || '',
                    kondisi: item.kondisi || 'Baik',
                    tanggal_maintenance: item.tanggal_maintenance ? new Date(item.tanggal_maintenance).toISOString().split('T')[0] : '',
                });
            } else {
                reset();
                fetchNextCode();
            }
            clearErrors();
        }
    }, [isOpen, item]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setConfirmOpen(true);
    };

    const confirmSubmit = () => {
        if (isEdit) {
            post(route('sarpras.items.update', item?.id), {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    setConfirmOpen(false);
                    onClose();
                },
                onError: (errors) => {
                    setConfirmOpen(false);
                    console.error('Update sarpras item error:', errors);
                }
            });
        } else {
            post(route('sarpras.items.store', sarprasId), {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    setConfirmOpen(false);
                    onClose();
                },
                onError: (errors) => {
                    setConfirmOpen(false);
                    console.error('Create sarpras item error:', errors);
                }
            });
        }
    };

    return (
        <>
            <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{isEdit ? 'Edit Unit' : 'Tambah Unit Baru'}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label>Kode Inventaris</Label>
                            <div className="flex gap-2">
                                <Input
                                    value={data.kode_inventaris}
                                    onChange={e => setData('kode_inventaris', e.target.value)}
                                    placeholder="Contoh: LAP-001-A"
                                    className="flex-1"
                                />
                                {!isEdit && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="icon"
                                        onClick={fetchNextCode}
                                        disabled={generatingCode}
                                        title="Generate Code"
                                    >
                                        <RotateCcw className={`h-4 w-4 ${generatingCode ? 'animate-spin' : ''}`} />
                                    </Button>
                                )}
                            </div>
                            <InputError message={errors.kode_inventaris} />
                        </div>

                        <div className="space-y-2">
                            <Label>Kondisi</Label>
                            <Select value={data.kondisi} onValueChange={v => setData('kondisi', v)}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="baik">Baik</SelectItem>
                                    <SelectItem value="rusak_ringan">Rusak Ringan</SelectItem>
                                    <SelectItem value="rusak_berat">Rusak Berat</SelectItem>
                                </SelectContent>
                            </Select>
                            <InputError message={(errors as any).kondisi} />
                        </div>

                        <div className="space-y-2">
                            <Label>Jadwal Maintenance (Opsional)</Label>
                            <Input
                                type="date"
                                value={data.tanggal_maintenance}
                                onChange={e => setData('tanggal_maintenance', e.target.value)}
                            />
                            <InputError message={(errors as any).tanggal_maintenance} />
                        </div>

                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>Batal</Button>
                            <Button type="submit" disabled={processing}>{processing ? 'Menyimpan...' : 'Simpan'}</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Konfirmasi Penyimpanan</DialogTitle>
                        <DialogDescription>
                            Apakah Anda yakin ingin {isEdit ? 'mengubah' : 'menyimpan'} data unit ini?
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setConfirmOpen(false)}>Batal</Button>
                        <Button onClick={confirmSubmit} disabled={processing}>
                            {processing ? 'Memproses...' : 'Ya, Simpan'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
