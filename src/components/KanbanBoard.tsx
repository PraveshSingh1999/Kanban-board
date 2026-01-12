import React from "react";
import Column from "./Column";
import { useStore } from "../store/store";
import { useShallow } from "zustand/react/shallow";
import {
    DndContext,
    DragOverlay,
    PointerSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent, DragStartEvent } from "@dnd-kit/core";

function KanbanBoard() {
    const activeBoardId = useStore((state) => state.activeBoardId);
    const columns = useStore(
        useShallow((state) =>
            Object.values(state.columns).filter(
                (column) => column.boardId === activeBoardId
            )
        )
    );
    const moveTask = useStore((state) => state.moveTask);
    const tasks = useStore((state) => state.tasks);

    const [activeTaskId, setActiveTaskId] = React.useState<string | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8, // 8px movement before drag starts
            },
        })
    );

    const handleDragStart = (event: DragStartEvent) => {
        setActiveTaskId(event.active.id as string);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveTaskId(null);

        if (!over) return;

        const taskId = active.id as string;
        const targetColumnId = over.id as string;

        if (taskId === targetColumnId) return;

        // Find the task to get its current column
        const task = tasks[taskId];
        if (!task) return;

        // If dropping on a column, add to the end
        if (columns.some((col) => col.id === targetColumnId)) {
            moveTask(taskId, targetColumnId);
        }
    };

    return (
        <DndContext
            sensors={sensors}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
        >
            <div className="w-full h-full p-6 flex flex-col lg:flex-row justify-between gap-10">
                {columns.map((column) => (
                    <Column key={column.id} columnId={column.id} />
                ))}
            </div>
            <DragOverlay>
                {activeTaskId && tasks[activeTaskId] ? (
                    <div className="w-full h-24 bg-white shadow-lg rounded-md flex justify-between items-start gap-2 px-1 py-1 opacity-90 rotate-3">
                        <div className="w-full h-full flex justify-around items-start py-2 px-2">
                            <div className="w-full h-full">
                                <h3 className="text-black font-bold">
                                    {tasks[activeTaskId].title}
                                </h3>
                                <p className="text-black text-sm">
                                    {tasks[activeTaskId].description || ""}
                                </p>
                            </div>
                        </div>
                    </div>
                ) : null}
            </DragOverlay>
        </DndContext>
    );
}

export default KanbanBoard;