import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type { JobImportEntry } from "@/dtos/job.dto";
import { type ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, Ban, CircleFadingArrowUp, Clock, MoreHorizontal, Sigma } from "lucide-react";

const columns: ColumnDef<JobImportEntry>[] = [
    {
        accessorKey: "filename",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    File Name
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            )
        },
        cell: ({ row }) => {
            const result = String(row.getValue("filename"));
            return <div className="font-medium">{result}</div>
        }
    },
    {
        accessorKey: "import_datetime",
        header: () => <div className="flex items-center text-right"><span>Import DateTime</span><Clock size={16} className="ms-2" /></div>,
        cell: ({ row }) => {
            const formattedDate = new Date(String(row.getValue("import_datetime"))).toLocaleString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
            });
            return <div className="font-medium">{formattedDate}</div>
        }
    },
    {
        accessorKey: "total_imported",
        header: () => <div className="flex items-center text-right"><span>Total Imported</span><Sigma size={16} className="ms-2" /></div>,
    },
    {
        accessorKey: "new_jobs",
        header: () => <div className="flex items-center text-right"><span>New Jobs</span><CircleFadingArrowUp size={16} className="ms-2 text-green-500" /></div>,
    },
    {
        accessorKey: "updated_jobs",
        header: () => <div className="flex items-center text-right"><span>Updated Jobs</span><CircleFadingArrowUp size={16} className="ms-2 text-yellow-500" /></div>,
    },
    {
        accessorKey: "failed_jobs",
        header: () => <div className="flex items-center text-right"><span>Failed Jobs</span><Ban size={16} className="ms-2 text-red-500" /></div>,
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