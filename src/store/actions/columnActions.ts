import type { Column } from "../../models/column";
import type { KanbanState } from "../kanbanSlice";

export function addColumnAction(
    state: KanbanState,
    column: Column
): Partial<KanbanState> {
    return {
        columns: { ...state.columns, [column.id]: column },
    };
}

export function updateColumnAction(
    state: KanbanState,
    id: string,
    column: Partial<Column>
): Partial<KanbanState> {
    return {
        columns: {
            ...state.columns,
            [id]: { ...state.columns[id], ...column },
        },
    };
}

export function deleteColumnAction(
    state: KanbanState,
    id: string
): Partial<KanbanState> {
    const columns = { ...state.columns };
    delete columns[id];
    return { columns };
}

