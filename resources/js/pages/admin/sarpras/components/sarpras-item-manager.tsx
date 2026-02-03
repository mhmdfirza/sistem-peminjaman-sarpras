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

interface SarprasItem {
    id: number;
    kode: string; // The database column is 'kode'
    kondisi_saat_ini: 'Baik' | 'Cacat' | 'Rusak'; // DB column is 'kondisi_saat_ini'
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

    return (
        <div className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
            {/* Header ... */}
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium">Daftar Unit Fisik</h3>
                <div className="flex items-center gap-2">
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
                            <TableHead>Kode Inventaris</TableHead>
                            <TableHead>Kondisi</TableHead>
                            <TableHead>Foto</TableHead>
                            <TableHead className="text-right">Aksi</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {loading ? (
                            <TableRow><TableCell colSpan={4} className="text-center py-4">Memuat data...</TableCell></TableRow>
                        ) : items.length === 0 ? (
                            <TableRow><TableCell colSpan={4} className="text-center py-4 text-muted-foreground">Tidak ada item ditemukan.</TableCell></TableRow>
                        ) : (
                            items.map(item => (
                                <TableRow key={item.id} className={item.deleted_at ? 'opacity-60 bg-red-50' : ''}>
                                    <TableCell className="font-mono font-medium">{item.kode}</TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            item.kondisi_saat_ini === 'Baik' ? 'default' :
                                                item.kondisi_saat_ini === 'Cacat' ? 'secondary' : 'destructive'
                                        }>
                                            {item.kondisi_saat_ini}
                                        </Badge>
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
        kondisi: 'Baik',
        tanggal_maintenance: '',
        image: null as File | null,
    });

    // Reset form when modal opens
    useEffect(() => {
        if (isOpen) {
            if (item) {
                setData({
                    kode_inventaris: item.kode || '',
                    kondisi: item.kondisi_saat_ini || 'Baik',
                    tanggal_maintenance: item.tanggal_maintenance ? new Date(item.tanggal_maintenance).toISOString().split('T')[0] : '',
                    image: null,
                });
            } else {
                reset();
                // Generate simple code suggestion (optional, skipping for now)
            }
            clearErrors();
        }
    }, [isOpen, item]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (isEdit) {
            post(`/sarpras/items/${item?.id}`, {
                onSuccess: () => onClose(),
                preserveScroll: true
            });
        } else {
            post(`/sarpras/${sarprasId}/items`, {
                onSuccess: () => onClose(),
                preserveScroll: true
            });
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{isEdit ? 'Edit Unit' : 'Tambah Unit Baru'}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label>Kode Inventaris</Label>
                        <Input
                            value={data.kode_inventaris}
                            onChange={e => setData('kode_inventaris', e.target.value)}
                            placeholder="Contoh: LAP-001-A"
                        />
                        <InputError message={errors.kode_inventaris} />
                    </div>

                    <div className="space-y-2">
                        <Label>Kondisi</Label>
                        <Select value={data.kondisi} onValueChange={v => setData('kondisi', v)}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Baik">Baik</SelectItem>
                                <SelectItem value="Cacat">Cacat</SelectItem>
                                <SelectItem value="Rusak">Rusak</SelectItem>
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

                    <div className="space-y-2">
                        <Label>Foto (Opsional)</Label>
                        <Input
                            type="file"
                            accept="image/*"
                            onChange={e => setData('image', e.target.files?.[0] || null)}
                        />
                        <InputError message={(errors as any).image} />
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose}>Batal</Button>
                        <Button type="submit" disabled={processing}>{processing ? 'Menyimpan...' : 'Simpan'}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
