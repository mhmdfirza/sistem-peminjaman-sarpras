import { cn } from "@/lib/utils";

interface StatusBadgeProps {
    status: string;
    type: "peminjaman" | "pengaduan" | "kondisi";
    className?: string;
}

export function StatusBadge({ status, type, className }: StatusBadgeProps) {
    const getVariant = () => {
        if (type === "peminjaman") {
            const variants: Record<string, { bg: string; text: string; border: string }> = {
                menunggu: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200" },
                disetujui: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
                ditolak: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
                dipinjam: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
                dikembalikan: { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200" },
            };
            return variants[status] || variants.menunggu;
        }

        if (type === "pengaduan") {
            const variants: Record<string, { bg: string; text: string; border: string }> = {
                baru: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200" },
                diproses: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
                selesai: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
            };
            return variants[status] || variants.baru;
        }

        if (type === "kondisi") {
            const variants: Record<string, { bg: string; text: string; border: string }> = {
                baik: { bg: "bg-green-50", text: "text-green-700", border: "border-green-200" },
                rusak_ringan: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200" },
                rusak_berat: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
                hilang: { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200" },
            };
            return variants[status] || variants.baik;
        }

        return { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200" };
    };

    const getLabel = () => {
        if (type === "kondisi") {
            const labels: Record<string, string> = {
                baik: "Baik",
                rusak_ringan: "Rusak Ringan",
                rusak_berat: "Rusak Berat",
                hilang: "Hilang",
            };
            return labels[status] || status;
        }
        return status.charAt(0).toUpperCase() + status.slice(1);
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
