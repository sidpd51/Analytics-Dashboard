import type { Todo } from "@/dtos/todo.dto";
import { queryOptions } from "@tanstack/react-query";

export function getTodosQueryOptions() {
    return queryOptions<Todo[]>({
        queryKey: ['todos'],
        queryFn: getTodos
    });
}

async function getTodos(): Promise<Todo[]> {
    const response = await fetch('https://dummyjson.com/todos?limit=100');
    const data = await response.json()
    return data.todos;
}
