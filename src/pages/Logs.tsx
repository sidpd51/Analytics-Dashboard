
import columns from "@/columns/job-columns"
import { DataTable } from "@/components/data-table/DataTable"
import data from "@/data/data"

export default function Logs() {
    return (
        <div>
            <DataTable columns={columns} data={data} filterColumn={"filename"} />
        </div>
    )
}
