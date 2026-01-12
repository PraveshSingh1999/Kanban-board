import type { StateCreator } from "zustand";
import type { Task } from "../models/task";
import type { Column } from "../models/column";
import type { Board } from "../models/board";
import {
    addTaskAction,
    updateTaskAction,
    deleteTaskAction,
    moveTaskAction,
} from "./actions/taskActions";
import {
    addColumnAction,
    updateColumnAction,
    deleteColumnAction,
} from "./actions/columnActions";
import {
    addBoardAction,
    updateBoardAction,
    deleteBoardAction,
} from "./actions/boardActions";

export interface KanbanState {
    boards: Record<string, Board>;
    columns: Record<string, Column>;
    tasks: Record<string, Task>;
    activeBoardId: string;
    addTask: (task: Task) => void;
    updateTask: (id: string, task: Partial<Task>) => void;
    deleteTask: (id: string) => void;
    addColumn: (column: Column) => void;
    updateColumn: (id: string, column: Partial<Column>) => void;
    deleteColumn: (id: string) => void;
    addBoard: (board: Board) => void;
    updateBoard: (id: string, board: Partial<Board>) => void;
    deleteBoard: (id: string) => void;
    setActiveBoardId: (id: string) => void;
    moveTask: (
        taskId: string,
        targetColumnId: string,
        targetIndex?: number
    ) => void;
}

export type KanbanSlice = StateCreator<
    KanbanState,
    [],
    [],
    Omit<KanbanState, "boards" | "columns" | "tasks" | "activeBoardId">
>;

export const createKanbanSlice: KanbanSlice = (set) => ({
    addTask: (task: Task) =>
        set((state) => addTaskAction(state, task) || state),
    updateTask: (id: string, task: Partial<Task>) =>
        set((state) => updateTaskAction(state, id, task)),
    deleteTask: (id: string) =>
        set((state) => deleteTaskAction(state, id) || state),
    addColumn: (column: Column) =>
        set((state) => addColumnAction(state, column)),
    updateColumn: (id: string, column: Partial<Column>) =>
        set((state) => updateColumnAction(state, id, column)),
    deleteColumn: (id: string) =>
        set((state) => deleteColumnAction(state, id)),
    addBoard: (board: Board) =>
        set((state) => addBoardAction(state, board)),
    updateBoard: (id: string, board: Partial<Board>) =>
        set((state) => updateBoardAction(state, id, board)),
    deleteBoard: (id: string) =>
        set((state) => deleteBoardAction(state, id)),
    setActiveBoardId: (id: string) =>
        set(() => ({
            activeBoardId: id,
        })),
    moveTask: (taskId: string, targetColumnId: string, targetIndex?: number) =>
        set((state) => moveTaskAction(state, taskId, targetColumnId, targetIndex) || state),
});

