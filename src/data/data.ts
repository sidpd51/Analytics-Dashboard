import type { JobImportEntry } from "@/dtos/job.dto";

const data: JobImportEntry[] = [
    {
        "filename": "jobs_import_2025-08-01.csv",
        "import_datetime": "2025-08-01T10:15:30Z",
        "total_imported": 150,
        "new_jobs": 120,
        "updated_jobs": 25,
        "failed_jobs": 5
    },
    {
        "filename": "jobs_import_2025-08-02.csv",
        "import_datetime": "2025-08-02T09:50:00Z",
        "total_imported": 180,
        "new_jobs": 150,
        "updated_jobs": 20,
        "failed_jobs": 10
    },
    {
        "filename": "jobs_import_2025-08-03.csv",
        "import_datetime": "2025-08-03T08:40:00Z",
        "total_imported": 200,
        "new_jobs": 170,
        "updated_jobs": 20,
        "failed_jobs": 10
    }
];

export default data;