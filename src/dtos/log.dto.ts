export type LogImportEntry = {
    id: string,
    filename: string;
    import_datetime: string; // ISO 8601 format, e.g., "2025-08-01T10:15:30Z"
    total_imported: number;
    new_jobs: number;
    updated_jobs: number;
    failed_jobs: number;
};

export type JobImportLog = LogImportEntry[];