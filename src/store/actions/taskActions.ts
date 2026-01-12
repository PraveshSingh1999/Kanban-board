import type { Task } from "../../models/task";
import type { Column } from "../../models/column";
import type { KanbanState } from "../kanbanSlice";
import { reorder, remove, insert } from "../../utils/arrayUtils";

export function addTaskAction(
    state: KanbanState,
    task: Task
): Partial<KanbanState> | null {
    const column = state.columns[task.columnId];
    if (!column) return null;

    return {
        tasks: { ...state.tasks, [task.id]: task },
        columns: {
            ...state.columns,
            [task.columnId]: {
                ...column,
                tasksIds: [...column.tasksIds, task.id],
            },
        },
    };
}

export function updateTaskAction(
    state: KanbanState,
    id: string,
    task: Partial<Task>
): Partial<KanbanState> {
    return {
        tasks: {
            ...state.tasks,
            [id]: { ...state.tasks[id], ...task },
        },
    };
}

export function deleteTaskAction(
    state: KanbanState,
    id: string
): Partial<KanbanState> | null {
    const task = state.tasks[id];
    if (!task) return null;

    const column = state.columns[task.columnId];
    if (!column) return null;

    const tasks = { ...state.tasks };
    delete tasks[id];

    return {
        tasks,
        columns: {
            ...state.columns,
            [task.columnId]: {
                ...column,
                tasksIds: remove(column.tasksIds, id),
            },
        },
    };
}

export function moveTaskAction(
    state: KanbanState,
    taskId: string,
    targetColumnId: string,
    targetIndex?: number
): Partial<KanbanState> | null {
    const task = state.tasks[taskId];
    if (!task) return null;

    const sourceColumnId = task.columnId;
    const sourceColumn = state.columns[sourceColumnId];
    const targetColumn = state.columns[targetColumnId];

    if (!sourceColumn || !targetColumn) return null;

    const isSameColumn = sourceColumnId === targetColumnId;

    if (isSameColumn) {
        return handleSameColumnReorder(
            state,
            sourceColumn,
            sourceColumnId,
            taskId,
            targetIndex
        );
    } else {
        return handleCrossColumnMove(
            state,
            task,
            sourceColumn,
            targetColumn,
            sourceColumnId,
            targetColumnId,
            taskId,
            targetIndex
        );
    }
}

function handleSameColumnReorder(
    state: KanbanState,
    column: Column,
    columnId: string,
    taskId: string,
    targetIndex?: number
): Partial<KanbanState> {
    const finalIndex =
        targetIndex !== undefined && targetIndex >= 0
            ? targetIndex
            : column.tasksIds.length - 1;
    const reorderedTasksIds = reorder(column.tasksIds, taskId, finalIndex);

    return {
        columns: {
            ...state.columns,
            [columnId]: {
                ...column,
                tasksIds: reorderedTasksIds,
            },
        },
    };
}

function handleCrossColumnMove(
    state: KanbanState,
    task: Task,
    sourceColumn: Column,
    targetColumn: Column,
    sourceColumnId: string,
    targetColumnId: string,
    taskId: string,
    targetIndex?: number
): Partial<KanbanState> {
    const sourceTasksIds = remove(sourceColumn.tasksIds, taskId);

    let targetTasksIds = [...targetColumn.tasksIds];
    if (targetIndex !== undefined && targetIndex >= 0) {
        targetTasksIds = insert(targetTasksIds, taskId, targetIndex);
    } else {
        targetTasksIds.push(taskId);
    }

    return {
        tasks: {
            ...state.tasks,
            [taskId]: { ...task, columnId: targetColumnId },
        },
        columns: {
            ...state.columns,
            [sourceColumnId]: {
                ...sourceColumn,
                tasksIds: sourceTasksIds,
            },
            [targetColumnId]: {
                ...targetColumn,
                tasksIds: targetTasksIds,
            },
        },
    };
}

