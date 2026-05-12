import { Badge } from '@/components/ui/badge';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PenTool } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import SarprasItemManager from './sarpras-item-manager';

interface ItemSheetProps {
    isOpen: boolean;
    onClose: () => void;
    item: any;
}

export default function ItemSheet({ isOpen, onClose, item }: ItemSheetProps) {
    if (!item) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-[800px] h-[90vh] flex flex-col p-0 gap-0">
                <DialogHeader className="p-6 pb-2">
                    <DialogTitle>Detail Sarpras</DialogTitle>
                    <DialogDescription>
                        Manajemen unit dan item untuk {item.nama}.
                    </DialogDescription>
                </DialogHeader>

                <ScrollArea className="flex-1 p-6 pt-2">
                    <div className="space-y-6">
                        {/* Basic Info */}
                        <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-lg border">
                            <div className="col-span-2 flex items-center gap-4">
                                {item.image ? (
                                    <img src={`/storage/${item.image}`} alt={item.nama} loading="lazy" className="h-16 w-16 object-cover rounded-md border" />
                                ) : (
                                    <div className="h-16 w-16 bg-slate-200 rounded-md border flex items-center justify-center text-xs text-muted-foreground">No Img</div>
                                )}
                                <div>
                                    <h3 className="font-semibold text-lg">{item.nama}</h3>
                                    <p className="text-sm text-muted-foreground font-mono">{item.kode}</p>
                                </div>
                            </div>

                            <div>
                                <p className="text-xs text-muted-foreground">Kategori</p>
                                <p className="text-sm font-medium">{item.category?.nama_kategori || '-'}</p>
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Jenis Barang</p>
                                <Badge variant={item.keterangan === 'asset' ? 'default' : 'secondary'} className="mt-1">
                                    {item.keterangan === 'asset' ? 'Asset' : 'Consumable'}
                                </Badge>
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Lokasi</p>
                                <p className="text-sm font-medium">{item.lokasi?.nama_lokasi || '-'}</p>
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Total Item</p>
                                <p className="text-sm font-medium">{item.items_count !== undefined ? item.items_count : item.jumlah_stok} unit</p>
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground">Status Umum</p>
                                <Badge variant="outline" className="mt-1">{item.status}</Badge>
                            </div>
                            {item.catatan && (
                                <div className="col-span-2">
                                    <p className="text-xs text-muted-foreground">Catatan</p>
                                    <p className="text-sm mt-1">{item.catatan}</p>
                                </div>
                            )}
                        </div>

                        {/* QR Code Section */}
                        <div className="flex flex-col items-center justify-center p-6 border rounded-lg bg-white shadow-sm">
                            <QRCodeSVG value={item.kode} size={150} level="H" includeMargin={true} />
                            <p className="mt-4 text-lg font-mono font-bold tracking-wider">{item.kode}</p>
                            <p className="text-xs text-muted-foreground mt-1">Scan QR ini untuk identifikasi barang</p>
                        </div>

                        <Separator />

                        {/* Item Manager */}
                        <SarprasItemManager sarprasId={item.id} />

                        <Separator />

                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <PenTool className="h-4 w-4 text-muted-foreground" />
                                <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Audit Log</h3>
                            </div>
                            <div className="text-xs text-muted-foreground">
                                Dibuat pada: {new Date(item.created_at).toLocaleString()} <br />
                                Terakhir update: {new Date(item.updated_at).toLocaleString()}
                            </div>
                        </div>
                    </div>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
}
