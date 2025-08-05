
import { DataTableColumnHeader } from "@/components/data-table/data-table-column-header";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type { LogImportEntry } from "@/dtos/log.dto";
import { type ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";

const columns: ColumnDef<LogImportEntry>[] = [
    {
        id: "select",
        header: ({ table }) => (
            <Checkbox
                checked={
                    table.getIsAllPageRowsSelected() ||
                    (table.getIsSomePageRowsSelected() && "indeterminate")
                }
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
                aria-label="Select all"
                className="me-2"
            />
        ),
        cell: ({ row }) => (
            <Checkbox
                checked={row.getIsSelected()}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
                aria-label="Select row"
            />
        ),
        enableSorting: false,
        enableHiding: false,
    },
    {
        accessorKey: "filename",
        header: ({ column }) => (<DataTableColumnHeader column={column} title={"File Name"} />),
        cell: ({ row }) => {
            const result = String(row.getValue("filename"));
            return <div className="font-medium">{result}</div>
        }
    },
    {
        accessorKey: "import_datetime",
        header: ({ column }) => <DataTableColumnHeader column={column} title={"Import DateTime"} />,
        cell: ({ row }) => {
            const formattedDate = new Date(row.getValue("import_datetime")).toLocaleString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
            });
            return <div className="font-medium">{formattedDate}</div>;
        }
    },
    {
        accessorKey: "total_imported",
        header: ({ column }) => (<DataTableColumnHeader column={column} title={"Total Imported"} />),
    },
    {
        accessorKey: "new_jobs",
        header: ({ column }) => (<DataTableColumnHeader column={column} title={"New Jobs"} />),
    },
    {
        accessorKey: "updated_jobs",
        header: ({ column }) => (<DataTableColumnHeader column={column} title={"Updated Jobs"} />),
    },
    {
        accessorKey: "failed_jobs",
        header: ({ column }) => (<DataTableColumnHeader column={column} title={"Failed Jobs"} />)
    },
    {
        id: "actions",
        cell: ({ row }) => {
            const log = row.original

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem
                            onClick={() => navigator.clipboard.writeText(log.filename)}
                        >
                            Copy Log Id
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>View customer</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )
        },
    },
]

export default columns;