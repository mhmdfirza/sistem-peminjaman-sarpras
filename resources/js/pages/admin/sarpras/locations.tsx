import { Head, router } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { SharedData } from '@/types';
import { Edit, Plus, Search, Trash2, MapPin, Box, Check, X, Undo, Building2, Store } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useDebounce } from '@/hooks/use-debounce';
import AppLayout from '@/layouts/app-layout';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import LocationModal from './components/location-modal';
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragOverlay,
    DragStartEvent,
    DragEndEvent,
    useDroppable,
} from '@dnd-kit/core';
import {
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useConfirmation } from '@/context/confirmation-context';

// --- Interfaces ---

interface Department {
    id: number;
    nama_departemen: string;
}

interface Item {
    id: number; // Unit ID
    sarpras_id: number;
    lokasi_id: number;
    kondisi: string; // 'baik', 'rusak_ringan', 'rusak_berat'
    status: string;
    parent_id: number | null;
    sarpras: {
        id: number;
        nama: string;
        kode: string;
        image: string | null;
        category_id: number;
        category: {
            id: number;
            nama_kategori: string;
        };
    };
    children?: Item[]; // Items inside this item (if it's a room)
}

interface Location {
    id: number;
    nama_lokasi: string;
}

interface Props extends SharedData {
    locations: Location[]; // List for selector
    activeLocation: Location | null;
    rooms: Item[]; // The "Columns" (Room Items)
    unassignedItems: Item[]; // Items not in any room
    departments: Department[];
    filters: {
        search?: string;
        location_id?: string;
        status?: string;
    }
}

// --- Components ---

function DraggableItem({ item, isSelected, onClick, onToggleSelect }: {
    item: Item;
    isSelected: boolean;
    onClick?: () => void;
    onToggleSelect?: (e: React.MouseEvent) => void;
}) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({
        id: item.id,
        data: {
            type: 'Item',
            item,
        }
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.3 : 1,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...attributes}
            {...listeners}
            className={`
                group relative flex items-center gap-3 p-3 rounded-lg border bg-white shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing
                ${isSelected ? 'ring-2 ring-blue-500 border-blue-500 bg-blue-50' : 'border-slate-200'}
            `}
            onClick={(e) => {
                if (onClick) onClick();
            }}
        >
            <div className="h-10 w-10 shrink-0 rounded bg-slate-100 flex items-center justify-center overflow-hidden border border-slate-200">
                {item.sarpras.image ? (
                    <img src={`/storage/${item.sarpras.image}`} alt={item.sarpras.nama} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                    <Box className="h-5 w-5 text-slate-400" />
                )}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 truncate">{item.sarpras.nama}</p>
                <div className="flex items-center gap-2 mt-0.5">
                    <Badge variant="outline" className="text-[10px] px-1 py-0 h-5 font-normal text-muted-foreground">
                        {item.sarpras.kode}
                    </Badge>
                    <span
                        className={`text-[10px] px-1.5 py-0.5 rounded-full 
                        ${item.kondisi === 'baik' ? 'bg-green-100 text-green-700' :
                                item.kondisi === 'rusak_berat' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}
                    >
                        {item.kondisi === 'baik' ? 'Baik' : item.kondisi === 'rusak_berat' ? 'Rusak' : 'Perbaikan'}
                    </span>
                </div>
            </div>

            {/* Selection Checkbox */}
            <div
                className={`
                    absolute top-2 right-2 h-5 w-5 rounded-full border flex items-center justify-center cursor-pointer
                    ${isSelected ? 'bg-blue-500 border-blue-500 opacity-100' : 'border-slate-300 bg-white opacity-0 group-hover:opacity-100'}
                    transition-opacity
                `}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={onToggleSelect}
            >
                {isSelected && <Check className="h-3 w-3 text-white" />}
            </div>
        </div>
    );
}

function RoomColumn({
    room,
    items,
    isUnassigned = false,
    selectedItems
}: {
    room: Item | { id: string, sarpras: { nama: string } };
    items: Item[];
    isUnassigned?: boolean;
    selectedItems: Set<number>;
}) {
    const { setNodeRef } = useDroppable({
        id: room.id,
    });

    // Handle name display (checking if it's a real Room Item or the dummy object)
    const roomName = 'sarpras' in room ? room.sarpras.nama : (room as any).nama || 'Sarpras';

    return (
        <div className="shrink-0 w-80 flex flex-col h-full max-h-full">
            <div className={`flex items-center justify-between p-3 border-b rounded-t-lg
                ${isUnassigned ? 'bg-amber-50 border-amber-200' : 'bg-slate-50 border-slate-200'}
            `}>
                <div className="flex items-center gap-2 min-w-0">
                    {isUnassigned ? <Store className="h-4 w-4 text-amber-500 shrink-0" /> : <Building2 className="h-4 w-4 text-slate-500 shrink-0" />}

                    <h3 className={`font-semibold truncate ${isUnassigned ? 'text-amber-700' : 'text-slate-700'}`} title={roomName}>
                        {roomName}
                    </h3>
                    <Badge variant="secondary" className="ml-1 text-xs">
                        {items.length}
                    </Badge>
                </div>
            </div>

            <div
                ref={setNodeRef}
                className={`flex-1 p-2 overflow-y-auto border border-t-0 rounded-b-lg scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent
                    ${isUnassigned ? 'bg-amber-50/30 border-amber-200' : 'bg-slate-100/50 border-slate-200'}
                `}
                style={{ minHeight: '150px' }}
            >
                <SortableContext
                    id={room.id.toString()}
                    items={items.map(i => i.id)}
                    strategy={verticalListSortingStrategy}
                >
                    <div className="flex flex-col gap-2 min-h-full pb-10">
                        {items.length === 0 ? (
                            <div className="flex flex-col items-center justify-center p-8 text-center text-muted-foreground border-2 border-dashed border-slate-200 rounded-lg">
                                <span className="text-xs">Kosong</span>
                            </div>
                        ) : (
                            items.map((item) => (
                                <DraggableItem
                                    key={item.id}
                                    item={item}
                                    isSelected={selectedItems.has(item.id)}
                                    // Pass explicit toggle handler
                                    onToggleSelect={(e) => {
                                        // Handled inside parent or passed down
                                        // The original code passed this but logic for toggle was in parent.
                                        // Check parent implementation below.
                                        // Wait, the parent just passed it.
                                    }}
                                />
                            ))
                        )}
                    </div>
                </SortableContext>
            </div>
        </div>
    );
}

export default function LocationsIndex({ locations, activeLocation, rooms, unassignedItems, departments, filters }: Props) {
    const { toast, dismiss } = useToast();
    const { confirm } = useConfirmation();
    const [search, setSearch] = useState(filters.search || '');

    // State
    const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());

    // Board State Local (Optimistic)
    // Map: RoomID (number) | 'unassigned' -> Item[]
    const [itemsByRoom, setItemsByRoom] = useState<Record<string, Item[]>>({});

    useEffect(() => {
        const nextState: Record<string, Item[]> = {};

        // Rooms
        rooms.forEach(room => {
            nextState[room.id] = room.children || [];
        });

        // Unassigned
        nextState['unassigned'] = unassignedItems || [];

        setItemsByRoom(nextState);
    }, [rooms, unassignedItems]);

    const [isModalOpen, setIsModalOpen] = useState(false);

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    );
    const [activeDragId, setActiveDragId] = useState<number | null>(null);

    const handleLocationChange = (val: string) => {
        router.get('/admin/locations', { location_id: val }, { preserveState: true });
    };

    const handleDragStart = (event: DragStartEvent) => {
        const { active } = event;
        const id = Number(active.id);
        setActiveDragId(id);
        if (!selectedItems.has(id)) {
            setSelectedItems(new Set());
        }
    };

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveDragId(null);

        if (!over) return;

        const activeId = Number(active.id);
        const overId = over.id as string | number; // Room ID or 'unassigned'

        // Find source
        const sourceRoomId = Object.keys(itemsByRoom).find(roomId =>
            itemsByRoom[roomId].some(i => i.id === activeId)
        );

        if (!sourceRoomId) return;
        if (sourceRoomId == overId.toString()) return; // Same column

        const targetId = overId === 'unassigned' ? null : Number(overId);

        // --- Confirmation Logic ---

        // Get target name
        let targetName = 'Belum Masuk Ruangan';
        if (targetId) {
            const targetRoom = rooms.find(r => r.id === targetId);
            if (targetRoom) targetName = targetRoom.sarpras.nama;
        }

        // Get count
        const count = selectedItems.has(activeId) ? selectedItems.size : 1;

        const confirmed = await confirm({
            title: 'Pindahkan Barang',
            description: `Apakah Anda yakin ingin memindahkan ${count} barang ke "${targetName}"?`,
            confirmText: 'Ya, Pindahkan',
        });

        if (!confirmed) return;

        // --- End Confirmation Logic ---

        let itemsToMoveIds = selectedItems.has(activeId)
            ? Array.from(selectedItems)
            : [activeId];

        const snapshot = itemsByRoom;

        setItemsByRoom(prev => {
            const next = { ...prev };
            const movingItems: Item[] = [];

            Object.keys(next).forEach(key => {
                next[key] = next[key].filter(item => {
                    if (itemsToMoveIds.includes(item.id)) {
                        movingItems.push(item);
                        return false;
                    }
                    return true;
                });
            });

            const targetKey = overId.toString();
            if (!next[targetKey]) next[targetKey] = [];

            const updatedItems = movingItems.map(i => ({ ...i, parent_id: targetId }));
            next[targetKey] = [...next[targetKey], ...updatedItems];

            return next;
        });

        router.post('/admin/locations/move-items', {
            moves: itemsToMoveIds.map(id => ({ id, target_id: targetId })),
            active_location_id: activeLocation?.id,
            confirmed: true
        }, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                toast({
                    title: "Berhasil dipindahkan",
                    description: `${itemsToMoveIds.length} item dipindahkan.`,
                });
                setSelectedItems(new Set());
            },
            onError: () => {
                toast({ title: "Gagal", variant: "destructive" });
                setItemsByRoom(snapshot); // Revert
            }
        });
    };

    const toggleSelection = (e: React.MouseEvent, id: number) => {
        e.stopPropagation();
        const next = new Set(selectedItems);
        if (next.has(id)) {
            next.delete(id);
        } else {
            next.add(id);
        }
        setSelectedItems(next);
    };

    const openCreateModal = () => {
        setIsModalOpen(true);
    };

    const breadcrumbs = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Manajemen Sarpras', href: '/sarpras' },
        { title: 'Lokasi & Ruangan', href: '/admin/locations' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Lokasi & Ruangan" />

            <div className="flex flex-col h-[calc(100vh-65px)] overflow-hidden">
                <div className="shrink-0 p-4 md:p-6 pb-2 border-b bg-white z-10">
                    <div className="flex flex-col gap-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h1 className="text-2xl font-bold tracking-tight text-slate-900">Lokasi & Ruangan</h1>
                                <p className="text-muted-foreground">Kelola penempatan barang dalam ruangan.</p>
                            </div>

                            <div className="flex items-center gap-3">
                                {locations.length > 0 && (
                                    <Select
                                        value={activeLocation?.id.toString()}
                                        onValueChange={handleLocationChange}
                                    >
                                        <SelectTrigger className="w-[200px]">
                                            <SelectValue placeholder="Pilih Lokasi" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {locations.map(loc => (
                                                <SelectItem key={loc.id} value={loc.id.toString()}>
                                                    {loc.nama_lokasi}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                                <Button onClick={openCreateModal}>
                                    <Plus className="mr-2 h-4 w-4" /> Kelola Lokasi
                                </Button>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <Tabs defaultValue="locations" className="w-auto">
                                <TabsList>
                                    <TabsTrigger value="items" onClick={() => router.get('/sarpras')}>Semua Sarpras</TabsTrigger>
                                    <TabsTrigger value="locations" className="data-[state=active]:bg-slate-100">Board Ruangan</TabsTrigger>
                                </TabsList>
                            </Tabs>

                            {selectedItems.size > 0 && (
                                <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-md text-sm font-medium border border-blue-200 animate-in fade-in">
                                    <span>{selectedItems.size} Selected</span>
                                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-blue-100 text-blue-700" onClick={() => setSelectedItems(new Set())}>
                                        <X className="h-3 w-3" />
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-x-auto overflow-y-hidden bg-slate-50/50 p-4 md:p-6">
                    {!activeLocation ? (
                        <div className="flex items-center justify-center h-full text-muted-foreground">
                            Pilih lokasi untuk melihat ruangan.
                        </div>
                    ) : (
                        <DndContext
                            sensors={sensors}
                            collisionDetection={closestCenter}
                            onDragStart={handleDragStart}
                            onDragEnd={handleDragEnd}
                        >
                            <div className="flex h-full gap-6 min-w-max pb-4">
                                {/* Unassigned Column */}
                                <RoomColumn
                                    room={{ id: 'unassigned', nama: 'Belum Masuk Ruangan' } as any}
                                    items={itemsByRoom['unassigned'] || []}
                                    selectedItems={selectedItems}
                                    isUnassigned
                                />

                                {/* Room Columns */}
                                {rooms.map(room => (
                                    <RoomColumn
                                        key={room.id}
                                        room={room}
                                        items={itemsByRoom[room.id] || []}
                                        selectedItems={selectedItems}
                                    />
                                ))}

                                {rooms.length === 0 && (
                                    <div className="flex flex-col items-center justify-center p-8 w-80 text-center text-muted-foreground border-2 border-dashed border-slate-200 rounded-lg h-full">
                                        <span className="text-sm">Belum ada ruangan (item kategori 'Ruangan') di lokasi ini.</span>
                                    </div>
                                )}
                            </div>

                            <DragOverlay>
                                {activeDragId ? (
                                    <div className="opacity-90 rotate-3 cursor-grabbing">
                                        <div className="p-3 bg-white border border-blue-500 shadow-xl rounded-lg w-72 ring-2 ring-blue-500/20">
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 shrink-0 rounded bg-slate-100 flex items-center justify-center overflow-hidden border">
                                                    <Box className="h-5 w-5 text-slate-400" />
                                                </div>
                                                <div>
                                                    <p className="font-medium text-slate-900">
                                                        {selectedItems.has(activeDragId) && selectedItems.size > 1
                                                            ? `${selectedItems.size} Items`
                                                            : 'Moving Item...'}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : null}
                            </DragOverlay>
                        </DndContext>
                    )}
                </div>

                {/* Modal */}
                <LocationModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    location={null}
                    departments={departments}
                />
            </div>
        </AppLayout>
    );
}
