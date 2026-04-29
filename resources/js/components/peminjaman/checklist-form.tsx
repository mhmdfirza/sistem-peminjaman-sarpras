import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, Plus, X, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";

/**
 * Represents a single accessory or condition checklist sub-item within a ChecklistItem.
 */
export interface KelengkapanItem {
    /** Human-readable label (e.g., 'Kabel/Charger', 'Tas/Box') */
    label: string;
    /** Whether this accessory is present and in acceptable condition */
    checked: boolean;
    /** True if this sub-item was added manually by the petugas during pickup */
    is_custom: boolean;
}

/**
 * Represents the condition record for a single physical unit being checked out or returned.
 */
export interface ChecklistItem {
    /** Existing record ID (only present when updating a return record) */
    id?: number;
    /** Links this check to a specific `PeminjamanDetail` row during return */
    detail_peminjaman_id?: number;
    sarpras_id: number;
    nama_item: string;
    /** Physical condition assessed by the petugas at pickup or return time */
    condition_status: 'baik' | 'rusak' | 'hilang' | 'tidak_ada' | 'lecet';
    /** Array of accessory/sub-condition checks */
    kelengkapan: KelengkapanItem[];
    /** Original accessory state recorded at pickup, used for comparison in return mode */
    original_kelengkapan?: KelengkapanItem[];
    catatan: string;
    jumlah_diserahkan?: number;
    foto_bukti?: File | null;
}

/**
 * Props for ChecklistForm.
 */
interface ChecklistFormProps {
    /** Array of checklist items to render in the table */
    items: ChecklistItem[];
    /**
     * Determines the form's operational mode:
     * - `pickup`: Fully editable. Petugas can add/remove items and custom sub-checks.
     * - `return`: Item list is fixed from pickup. Only condition status and notes are editable.
     *             Displays a side-by-side comparison with the original pickup checklist.
     */
    mode: 'pickup' | 'return';
    /** Callback to propagate state changes to the parent page */
    onUpdate: (items: ChecklistItem[]) => void;
    /** Pre-fills the first new item's name when adding via the 'Tambah Item' button */
    sarprasName?: string;
    sarprasId?: number;
}

/**
 * A dual-mode checklist form for physical asset condition recording.
 *
 * This is the most critical UI component in the loan lifecycle. It is used in two contexts:
 *
 * **Pickup Mode** (`mode='pickup'`):
 * - Petugas fills in the initial condition of each item.
 * - Can add/remove items and append custom sub-condition notes (e.g., "Goresan di layar").
 * - Default kelengkapan items (Unit, Kabel/Charger, Tas/Box) are pre-populated.
 *
 * **Return Mode** (`mode='return'`):
 * - Item list is locked and pre-filled from the pickup record.
 * - Renders a side-by-side comparison: left column = pickup state (read-only), right = current state (editable).
 * - **Change Detection**: Checks where `checked` status differs from `original_kelengkapan`
 *   are visually highlighted in orange with a ring indicator.
 * - **Notes Validation**: The `catatan` textarea turns red-bordered when condition is not 'baik' and notes are empty,
 *   prompting the petugas to document any damage before completing the return.
 */
export function ChecklistForm({ items, mode, onUpdate, sarprasName, sarprasId }: ChecklistFormProps) {
    const [newItemCustomLabel, setNewItemCustomLabel] = useState<string>("");

    const addItem = () => {
        const defaultKelengkapan: KelengkapanItem[] = [
            { label: 'Unit', checked: true, is_custom: false },
            { label: 'Kabel/Charger', checked: true, is_custom: false },
            { label: 'Tas/Box', checked: true, is_custom: false },
        ];

        const newItem: ChecklistItem = {
            sarpras_id: sarprasId || 0,
            nama_item: items.length === 0 && sarprasName ? sarprasName : "",
            condition_status: 'baik',
            kelengkapan: defaultKelengkapan,
            catatan: "",
            jumlah_diserahkan: 1
        };
        onUpdate([...items, newItem]);
    };

    const updateItem = (index: number, field: keyof ChecklistItem, value: any) => {
        const newItems = [...items];
        newItems[index] = { ...newItems[index], [field]: value };
        onUpdate(newItems);
    };

    // Toggle checked status of a checklist item
    const toggleKelengkapanCheck = (itemIndex: number, subItemIndex: number) => {
        const newItems = [...items];
        const kelengkapan = [...(newItems[itemIndex].kelengkapan || [])];
        kelengkapan[subItemIndex] = {
            ...kelengkapan[subItemIndex],
            checked: !kelengkapan[subItemIndex].checked
        };
        newItems[itemIndex].kelengkapan = kelengkapan;
        onUpdate(newItems);
    };

    // Add a custom checklist sub-item (e.g. "Goresan di layar")
    const addCustomSubItem = (itemIndex: number, label: string) => {
        if (!label.trim()) return;
        const newItems = [...items];
        const kelengkapan = [...(newItems[itemIndex].kelengkapan || [])];
        kelengkapan.push({
            label: label,
            checked: true,
            is_custom: true
        });
        newItems[itemIndex].kelengkapan = kelengkapan;
        onUpdate(newItems);
    };

    // Remove a custom checklist sub-item
    const removeCustomSubItem = (itemIndex: number, subItemIndex: number) => {
        const newItems = [...items];
        const kelengkapan = [...(newItems[itemIndex].kelengkapan || [])];
        kelengkapan.splice(subItemIndex, 1);
        newItems[itemIndex].kelengkapan = kelengkapan;
        onUpdate(newItems);
    };

    const removeItem = (index: number) => {
        const newItems = [...items];
        newItems.splice(index, 1);
        onUpdate(newItems);
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Checklist Kondisi Barang</h3>
                {mode === 'pickup' && (
                    <Button type="button" size="sm" onClick={addItem} variant="outline">
                        <Plus className="h-4 w-4 mr-2" /> Tambah Item
                    </Button>
                )}
            </div>

            <div className="rounded-md border overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className={mode === 'return' ? "w-[15%]" : "w-[20%]"}>Nama Item</TableHead>
                            <TableHead className={mode === 'return' ? "w-[50%]" : "w-[30%]"}>Kelengkapan & Kondisi Fisik</TableHead>
                            <TableHead className="w-[15%]">Status {mode === 'return' ? 'Akhir' : 'Awal'}</TableHead>
                            <TableHead>Catatan</TableHead>
                            {mode === 'pickup' && <TableHead className="w-[50px]"></TableHead>}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {items.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={mode === 'pickup' ? 5 : 4} className="text-center text-muted-foreground py-8">
                                    Belum ada item checklist. Tambahkan item untuk diperiksa.
                                </TableCell>
                            </TableRow>
                        )}
                        {items.map((item, index) => (
                            <TableRow key={index} className="align-top">
                                <TableCell>
                                    {mode === 'pickup' ? (
                                        <Input
                                            value={item.nama_item}
                                            onChange={(e) => updateItem(index, 'nama_item', e.target.value)}
                                            placeholder="Nama Item..."
                                            className="font-medium"
                                        />
                                    ) : (
                                        <div className="space-y-1">
                                            <div className="font-medium">{item.nama_item}</div>
                                            {item.detail_peminjaman_id && (
                                                <Badge variant="outline" className="text-xs font-normal">
                                                    ID: {item.detail_peminjaman_id}
                                                </Badge>
                                            )}
                                        </div>
                                    )}
                                </TableCell>
                                <TableCell>
                                    <div className={mode === 'return' ? "grid grid-cols-2 gap-4" : "space-y-3"}>
                                        {/* Pickup Reference (Read-only) */}
                                        {mode === 'return' && (
                                            <div className="space-y-2 p-2 bg-slate-50/50 rounded border border-dashed">
                                                <div className="text-[10px] font-bold uppercase text-muted-foreground flex items-center justify-between">
                                                    <span>Saat Pinjam</span>
                                                    <Badge variant="outline" className="text-[9px] h-4 px-1 py-0 font-normal">Referensi</Badge>
                                                </div>
                                                <div className="space-y-1.5">
                                                    {(item.original_kelengkapan || []).map((orig, i) => (
                                                        <div key={i} className="flex items-start space-x-2 text-xs text-muted-foreground">
                                                            <div className={`mt-0.5 h-3 w-3 rounded border shrink-0 flex items-center justify-center ${orig.checked ? 'bg-slate-200 border-slate-300' : 'bg-transparent border-slate-200'}`}>
                                                                {orig.checked && <CheckCircle className="h-2 w-2 text-slate-500" />}
                                                            </div>
                                                            <span className={!orig.checked ? 'line-through opacity-50' : ''}>
                                                                {orig.label}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* List Kelengkapan (Editable) */}
                                        <div className="space-y-3">
                                            {mode === 'return' && (
                                                <div className="text-[10px] font-bold uppercase text-blue-600">Saat Kembali</div>
                                            )}
                                            <div className="space-y-2">
                                                {(item.kelengkapan || []).map((subItem, subIndex) => {
                                                    // Find if there's a difference from original
                                                    const orig = item.original_kelengkapan?.[subIndex];
                                                    const isDifferent = mode === 'return' && orig && orig.checked !== subItem.checked;

                                                    return (
                                                        <div key={subIndex} className="flex items-start justify-between group">
                                                            <div className="flex items-start space-x-2">
                                                                <input
                                                                    type="checkbox"
                                                                    id={`chk-${index}-${subIndex}`}
                                                                    checked={subItem.checked}
                                                                    onChange={() => toggleKelengkapanCheck(index, subIndex)}
                                                                    className={`mt-1 h-4 w-4 rounded border-gray-300 ${isDifferent ? 'ring-2 ring-orange-500 ring-offset-1' : ''}`}
                                                                />

                                                                <Label
                                                                    htmlFor={`chk-${index}-${subIndex}`}
                                                                    className={`text-sm cursor-pointer ${!subItem.checked ? 'text-muted-foreground line-through' : ''} ${isDifferent ? 'text-orange-600 font-semibold' : ''}`}
                                                                >
                                                                    {subItem.label}
                                                                </Label>
                                                                {subItem.is_custom && (
                                                                    <Badge variant="secondary" className="text-[10px] h-5 px-1">Custom</Badge>
                                                                )}
                                                            </div>

                                                            {mode === 'pickup' && subItem.is_custom && (
                                                                <Button
                                                                    type="button"
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    onClick={() => removeCustomSubItem(index, subIndex)}
                                                                    className="h-5 w-5 text-muted-foreground hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                                                >
                                                                    <X className="h-3 w-3" />
                                                                </Button>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>

                                            {/* Add Custom Label Input (Only Pickup) */}
                                            {mode === 'pickup' && (
                                                <div className="flex gap-2 items-center pt-2 border-t border-dashed">
                                                    <Input
                                                        placeholder="+ Tambah kondisi (misal: Lecet dikit)"
                                                        className="h-8 text-xs"
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter') {
                                                                e.preventDefault();
                                                                addCustomSubItem(index, e.currentTarget.value);
                                                                e.currentTarget.value = '';
                                                            }
                                                        }}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Select
                                        value={item.condition_status}
                                        onValueChange={(val) => updateItem(index, 'condition_status', val)}
                                    >
                                        <SelectTrigger className={
                                            item.condition_status === 'baik' ? 'text-green-600 font-medium' :
                                                ['rusak', 'rusak_berat'].includes(item.condition_status) ? 'text-red-600 font-medium' :
                                                    'text-orange-600 font-medium'
                                        }>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="baik">✅ Baik</SelectItem>
                                            <SelectItem value="lecet">⚠️ Lecet Ringan</SelectItem>
                                            <SelectItem value="rusak">❌ Rusak</SelectItem>
                                            <SelectItem value="hilang">⛔ Hilang</SelectItem>
                                            {mode === 'return' && <SelectItem value="tidak_ada">⛔ Tidak Ada</SelectItem>}
                                        </SelectContent>
                                    </Select>
                                </TableCell>
                                <TableCell>
                                    <Textarea
                                        value={item.catatan || ''}
                                        onChange={(e) => updateItem(index, 'catatan', e.target.value)}
                                        placeholder={item.condition_status !== 'baik' ? "Wajib diisi..." : "Catatan tambahan..."}
                                        className={`h-24 resize-none ${item.condition_status !== 'baik' && !item.catatan ? "border-red-500" : ""}`}
                                    />
                                </TableCell>
                                {mode === 'pickup' && (
                                    <TableCell>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => removeItem(index)}
                                            className="text-muted-foreground hover:text-red-500"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                )}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            {mode === 'pickup' && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground bg-blue-50 p-2 rounded border border-blue-100">
                    <div className="font-semibold text-blue-600">Info:</div>
                    Anda dapat menambahkan checklist custom (seperti "Goresan halus" atau "Tanpa dus") dengan mengetik di kolom input item dan menekan Enter.
                </div>
            )}
        </div>
    );
}

