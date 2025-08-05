import type { Table } from '@tanstack/react-table'
import { Input } from '../ui/input'

export function DataTableFilter<TData>({ table, filterColumn }: { table: Table<TData>, filterColumn: string }) {
    return (
        <Input
            placeholder="Filter..."
            value={(table.getColumn(filterColumn)?.getFilterValue() as string) ?? ""}
            onChange={(event) =>
                table.getColumn(filterColumn)?.setFilterValue(event.target.value)
            }
            className="max-w-sm"
        />
    )
}
