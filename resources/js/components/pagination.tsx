import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { router } from '@inertiajs/react';

/**
 * Props for the Pagination component.
 */
interface PaginationProps {
    /** The current active page number (1-indexed) */
    currentPage: number;
    /** The total number of pages available */
    lastPage: number;
    /** The total number of items across all pages */
    total: number;
    /** Number of items displayed per page (default: 10) */
    perPage?: number;
    /** Callback function triggered when a page button is clicked */
    onPageChange: (page: number) => void;
}

/**
 * A reusable pagination component that renders a sliding window of page numbers.
 * It automatically calculates which page numbers to show based on the current page
 * to ensure the UI remains compact even with a large number of pages.
 */
export function Pagination({ currentPage, lastPage, total, perPage = 10, onPageChange }: PaginationProps) {
    // Don't render the pagination controls if all items fit on a single page
    if (lastPage <= 1) return null;

    // Calculate sliding window
    const getPageNumbers = () => {
        const maxVisible = 5;
        const pages: number[] = [];

        if (lastPage <= maxVisible) {
            // Show all pages if total is less than max visible
            for (let i = 1; i <= lastPage; i++) {
                pages.push(i);
            }
        } else {
            // Calculate sliding window
            let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
            let end = Math.min(lastPage, start + maxVisible - 1);

            // Adjust start if we're near the end
            if (end - start < maxVisible - 1) {
                start = Math.max(1, end - maxVisible + 1);
            }

            for (let i = start; i <= end; i++) {
                pages.push(i);
            }
        }

        return pages;
    };

    const pageNumbers = getPageNumbers();
    const showing = Math.min(perPage, total - (currentPage - 1) * perPage);

    return (
        <div className="border-t bg-white p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground">
                Menampilkan <span className="font-medium text-slate-900">{showing}</span> dari{' '}
                <span className="font-medium text-slate-900">{total}</span> data
            </div>

            <div className="flex items-center gap-2">
                {/* Previous Button */}
                <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="h-9 px-3"
                >
                    <ChevronLeft className="h-4 w-4" />
                    <span className="hidden sm:inline ml-1">Previous</span>
                </Button>

                {/* Page Numbers */}
                <div className="flex gap-1">
                    {pageNumbers.map((page) => (
                        <Button
                            key={page}
                            size="sm"
                            variant={page === currentPage ? "default" : "outline"}
                            onClick={() => onPageChange(page)}
                            className={`h-9 w-9 p-0 ${page === currentPage
                                    ? 'bg-slate-900 text-white hover:bg-slate-800'
                                    : 'hover:bg-slate-100'
                                }`}
                        >
                            {page}
                        </Button>
                    ))}
                </div>

                {/* Next Button */}
                <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === lastPage}
                    className="h-9 px-3"
                >
                    <span className="hidden sm:inline mr-1">Next</span>
                    <ChevronRight className="h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
