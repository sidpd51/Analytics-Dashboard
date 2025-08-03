
import columns from "@/columns/job-columns"
import { DataTable } from "@/components/DataTable"
import data from "@/data/data"

const JobStatus = () => {
    return (
        <div>
            <DataTable columns={columns} data={data} />
        </div>
    )
}

export default JobStatus