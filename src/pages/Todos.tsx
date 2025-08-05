import columns from "@/columns/todo-columns";
import { DataTable } from "@/components/data-table/DataTable";
import type { Todo } from "@/dtos/todo.dto";
import { getTodosQueryOptions } from "@/query-options/todo.queryoptions";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router";

export default function Todos() {
    const { data, isLoading, error } = useQuery<Todo[]>(getTodosQueryOptions());
    const navigate = useNavigate();

    if (error instanceof Error) navigate('/404');
    return (
        <div>
            <DataTable columns={columns} data={isLoading ? [] : data!} filterColumn={"todo"} />
        </div>
    )
}

