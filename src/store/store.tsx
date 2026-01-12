import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Task } from "../models/task";
import {
    initialBoardsRecord,
    initialColumnsRecord,
    initialTasksRecord,
} from "../data/initialData";
import { createKanbanSlice, type KanbanState } from "./kanbanSlice";

// Helper to get initial state
const getInitialState = () => ({
    boards: initialBoardsRecord,
    columns: initialColumnsRecord,
    tasks: initialTasksRecord,
    activeBoardId: Object.keys(initialBoardsRecord)[0] || "",
});

// Helper to deserialize dates in tasks
const deserializeTasks = (
    tasks: Record<string, Omit<Task, "createdAt"> & { createdAt?: string | Date }>
): Record<string, Task> => {
    const deserialized: Record<string, Task> = {};
    for (const [id, task] of Object.entries(tasks)) {
        deserialized[id] = {
            ...task,
            createdAt: task.createdAt
                ? typeof task.createdAt === "string"
                    ? new Date(task.createdAt)
                    : task.createdAt
                : undefined,
        };
    }
    return deserialized;
};

export const useStore = create<KanbanState>()(
    persist(
        (...args) => ({
            ...getInitialState(),
            ...createKanbanSlice(...args),
        }),
        {
            name: "kanban-storage",
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                boards: state.boards,
                columns: state.columns,
                tasks: state.tasks,
                activeBoardId: state.activeBoardId,
            }),
            onRehydrateStorage: () => (state) => {
                if (state) {
                    // Deserialize dates in tasks after rehydration
                    state.tasks = deserializeTasks(state.tasks);
                }
            },
        }
    )
);


// ---- notes ----

// persist is Zustand middleware
// It automatically:
//  Saves state to storage when it changes
//  Restores it when the app reloads