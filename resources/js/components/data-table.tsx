import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { MoreHorizontal } from 'lucide-react';
import React from 'react';

/**
 * Column configuration for DataTable
 */
export interface DataTableColumn<T> {
    /** Column header text */
    header: string;
    /** Direct property accessor from data object */
    accessor?: keyof T;
    /** Custom render function for complex cell content */
    render?: (row: T) => React.ReactNode;
    /** Additional CSS classes for the cell */
    className?: string;
    /** Text alignment */
    align?: 'left' | 'center' | 'right';
}

/**
 * Action configuration for row actions menu
 */
export interface DataTableAction<T> {
    /** Action label - can be string or function that returns string based on row data */
    label: string | ((row: T) => string);
    /** Optional icon to display before label */
    icon?: React.ReactNode;
    /** Action handler function */
    onClick: (row: T) => void;
    /** Function to determine if action should be disabled */
    disabled?: (row: T) => boolean;
    /** Additional CSS classes for the action item */
    className?: string;
    /** Show separator before this action */
    separator?: boolean;
}

/**
 * Props for DataTable component
 */
export interface DataTableProps<T> {
    /** Array of data to display */
    data: T[];
    /** Column configuration array */
    columns: DataTableColumn<T>[];
    /** Optional actions for each row */
    actions?: DataTableAction<T>[];
    /** Message to display when no data */
    emptyMessage?: string;
    /** Number of columns (for empty state colspan) - auto-calculated if not provided */
    emptyColSpan?: number;
    /** Function to extract unique key from each row */
    keyExtractor: (row: T) => string | number;
    /** Optional double-click handler for row selection */
    onRowDoubleClick?: (row: T) => void;
    /** Optional array of selected row IDs for highlighting */
    selectedIds?: Array<string | number>;
    /** Optional function to get custom className for rows */
    getRowClassName?: (row: T) => string;
}

/**
 * Generic reusable data table component
 * 
 * @example
 * ```tsx
 * <DataTable
 *   data={users}
 *   keyExtractor={(row) => row.id}
 *   columns={[
 *     { header: 'Name', accessor: 'name' },
 *     { header: 'Email', accessor: 'email' },
 *     { 
 *       header: 'Role', 
 *       render: (row) => <Badge>{row.role}</Badge>
 *     }
 *   ]}
 *   actions={[
 *     {
 *       label: 'Edit',
 *       icon: <Edit className="mr-2 h-4 w-4" />,
 *       onClick: (row) => handleEdit(row)
 *     }
 *   ]}
 * />
 * ```
 */
export function DataTable<T>({
    data,
    columns,
    actions,
    emptyMessage = 'No data found.',
    emptyColSpan,
    keyExtractor,
    onRowDoubleClick,
    selectedIds,
    getRowClassName,
}: DataTableProps<T>) {
    // Calculate colspan for empty state
    const totalColumns = columns.length + (actions ? 1 : 0);
    const colspan = emptyColSpan || totalColumns;

    return (
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow className="bg-slate-50">
                        {columns.map((column, index) => (
                            <TableHead
                                key={index}
                                className={
                                    column.align === 'right'
                                        ? 'text-right'
                                        : column.align === 'center'
                                            ? 'text-center'
                                            : ''
                                }
                            >
                                {column.header}
                            </TableHead>
                        ))}
                        {actions && actions.length > 0 && (
                            <TableHead className="text-right">Aksi</TableHead>
                        )}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.length > 0 ? (
                        data.map((row) => {
                            const rowId = keyExtractor(row);
                            const isSelected = selectedIds?.includes(rowId);
                            const customClassName = getRowClassName?.(row) || '';

                            return (
                                <TableRow
                                    key={rowId}
                                    onDoubleClick={() => onRowDoubleClick?.(row)}
                                    className={`transition-colors ${onRowDoubleClick ? 'cursor-pointer select-none' : ''} ${customClassName}`}
                                    data-state={isSelected ? "selected" : undefined}
                                >
                                    {columns.map((column, columnIndex) => {
                                        let cellContent: React.ReactNode;

                                        if (column.render) {
                                            cellContent = column.render(row);
                                        } else if (column.accessor) {
                                            cellContent = String(row[column.accessor] ?? '-');
                                        } else {
                                            cellContent = '-';
                                        }

                                        return (
                                            <TableCell
                                                key={columnIndex}
                                                className={
                                                    column.className ||
                                                    (column.align === 'right'
                                                        ? 'text-right'
                                                        : column.align === 'center'
                                                            ? 'text-center'
                                                            : '')
                                                }
                                            >
                                                {cellContent}
                                            </TableCell>
                                        );
                                    })}
                                    {actions && actions.length > 0 && (
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                                                    {actions.map((action, actionIndex) => {
                                                        const label = typeof action.label === 'function'
                                                            ? action.label(row)
                                                            : action.label;

                                                        return (
                                                            <React.Fragment key={actionIndex}>
                                                                {action.separator && <DropdownMenuSeparator />}
                                                                <DropdownMenuItem
                                                                    onClick={() => action.onClick(row)}
                                                                    disabled={
                                                                        action.disabled
                                                                            ? action.disabled(row)
                                                                            : false
                                                                    }
                                                                    className={action.className}
                                                                >
                                                                    {action.icon}
                                                                    {label}
                                                                </DropdownMenuItem>
                                                            </React.Fragment>
                                                        );
                                                    })}
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    )}
                                </TableRow>
                            );
                        })
                    ) : (
                        <TableRow>
                            <TableCell colSpan={colspan} className="h-24 text-center">
                                {emptyMessage}
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
