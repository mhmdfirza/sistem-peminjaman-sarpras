import { cn } from "@/lib/utils";

/**
 * Props for the StatusBadge component.
 */
interface StatusBadgeProps {
    /** The raw status string from the backend (e.g., 'waiting', 'rusak_berat') */
    status?: string | null;
    /** Context type to determine which mapping dictionary to use */
    type: "peminjaman" | "pengaduan" | "kondisi";
    /** Additional CSS classes */
    className?: string;
}

/**
 * A highly reusable badge component that maps backend enum/status strings 
 * into human-readable Indonesian labels with appropriate color-coding.
 * It acts as a central dictionary for all status translations across the app.
 */
export function StatusBadge({ status, type, className }: StatusBadgeProps) {
    const safeStatus = status || "";

    // Maps raw status to Tailwind color utility classes based on the context type
    const getVariant = () => {
        if (type === "peminjaman") {
            const variants: Record<string, { bg: string; text: string; border: string }> = {
                pending: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200" },
                sedang_dipinjam: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
                selesai: { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200" },
                terlambat: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },

                // Legacy / Indonesian ID
                menunggu: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200" },
                disetujui: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
                ditolak: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
                dipinjam: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
                dikembalikan: { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200" },

                // English / Backend Constants
                waiting: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200" },
                waiting_for_pick: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
                rejected: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
                on_loan: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
                completed: { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200" },
                not_completed: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200" },
            };
            return variants[safeStatus] || variants.waiting;
        }

        if (type === "pengaduan") {
            const variants: Record<string, { bg: string; text: string; border: string }> = {
                baru: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200" },
                diproses: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
                selesai: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },

                // English matches
                new: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200" },
                processing: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
                resolved: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
            };
            return variants[safeStatus] || variants.baru;
        }

        if (type === "kondisi") {
            const variants: Record<string, { bg: string; text: string; border: string }> = {
                baik: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
                rusak_ringan: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200" },
                rusak_berat: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
                hilang: { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200" },
                tidak_ada: { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200" }, // For return checklist
            };
            return variants[safeStatus] || variants.baik;
        }

        return { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200" };
    };

    const getLabel = () => {
        if (!safeStatus) return "Unknown";

        const labels: Record<string, string> = {
            pending: "Menunggu Persetujuan",
            sedang_dipinjam: "Sedang Dipinjam",
            selesai: "Selesai",
            terlambat: "Terlambat",

            // Peminjaman
            waiting: "Menunggu Persetujuan",
            waiting_for_pick: "Siap Diambil",
            rejected: "Ditolak",
            on_loan: "Sedang Dipinjam",
            completed: "Dikembalikan",
            not_completed: "Tidak Lengkap",

            // Pengaduan
            new: "Baru",
            processing: "Diproses",
            resolved: "Selesai",

            // Kondisi
            baik: "Baik",
            rusak_ringan: "Rusak Ringan",
            rusak_berat: "Rusak Berat",
            hilang: "Hilang",
            tidak_ada: "Tidak Ada",
        };

        return labels[safeStatus] || safeStatus.charAt(0).toUpperCase() + safeStatus.slice(1).replace(/_/g, ' ');
    };

    const variant = getVariant();

    return (
        <span
            className={cn(
                "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
                variant.bg,
                variant.text,
                variant.border,
                className
            )}
        >
            {getLabel()}
        </span>
    );
}
