import type { Board } from "../models/board";
import type { Column } from "../models/column";
import type { Task } from "../models/task";

const boardId = "board-1";

export const initialBoard: Board = {
    id: boardId,
    name: "Pravesh Kanban Board",
};

export const initialColumns: Column[] = [
    {
        id: "column-1",
        boardId: boardId,
        title: "todo",
        tasksIds: ["task-1", "task-2", "task-6"],
    },
    {
        id: "column-2",
        boardId: boardId,
        title: "in progress",
        tasksIds: ["task-3", "task-4"],
    },
    {
        id: "column-3",
        boardId: boardId,
        title: "done",
        tasksIds: ["task-5"],
    },
];

export const initialTasks: Task[] = [
    {
        id: "task-1",
        columnId: "column-1",
        title: "Design landing page",
        description: "Create mockups and design the landing page layout",
        createdAt: new Date("2024-01-15"),
    },
    {
        id: "task-2",
        columnId: "column-1",
        title: "Set up project repository",
        description: "Initialize git repo and set up project structure",
        createdAt: new Date("2024-01-14"),
    },
    {
        id: "task-6",
        columnId: "column-1",
        title: "Write documentation",
        description: "Document all API endpoints and project setup instructions",
        createdAt: new Date("2024-01-16"),
    },
    {
        id: "task-3",
        columnId: "column-2",
        title: "Implement authentication",
        description: "Add user login and registration functionality",
        createdAt: new Date("2024-01-13"),
    },
    {
        id: "task-4",
        columnId: "column-2",
        title: "Create API endpoints",
        description: "Build REST API for task management",
        createdAt: new Date("2024-01-12"),
    },
    {
        id: "task-5",
        columnId: "column-3",
        title: "Project planning",
        description: "Complete project planning and requirement gathering",
        createdAt: new Date("2024-01-10"),
    },
];

// Convert arrays to Records for store initialization
export const initialBoardsRecord: Record<string, Board> = {
    [boardId]: initialBoard,
};

export const initialColumnsRecord: Record<string, Column> = initialColumns.reduce(
    (acc, column) => {
        acc[column.id] = column;
        return acc;
    },
    {} as Record<string, Column>
);

export const initialTasksRecord: Record<string, Task> = initialTasks.reduce(
    (acc, task) => {
        acc[task.id] = task;
        return acc;
    },
    {} as Record<string, Task>
);

