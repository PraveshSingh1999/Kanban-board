import TaskCard from "./TaskCard";
import { cn } from "../utils/cn";
import { Plus } from "lucide-react";
import { getColumnColor } from "../utils/columnUtils";
import { useStore } from "../store/store";
import { useShallow } from "zustand/react/shallow";
import type { Task } from "../models/task";
import { useDroppable } from "@dnd-kit/core";

function Column({ columnId }: { columnId: string }) {
  const column = useStore((state) => state.columns[columnId]);
  const tasks = useStore(
    useShallow((state) => {
      const col = state.columns[columnId];
      if (!col) return [];
      return col.tasksIds
        .map((taskId) => state.tasks[taskId])
        .filter((task): task is Task => task !== undefined);
    })
  );
  const addTask = useStore((state) => state.addTask);
  const deleteTask = useStore((state) => state.deleteTask);

  const { setNodeRef, isOver } = useDroppable({
    id: columnId,
  });

  const handleAddTask = () => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      columnId: columnId,
      title: "New Task",
      description: "Click to edit task description",
      createdAt: new Date(),
    };
    addTask(newTask);
  };

  if (!column) return null;

  const columnTitle = column.title;
  const stripColor = getColumnColor(columnTitle);
  const isDoneColumn = columnTitle.toLowerCase() === "done";

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "w-full h-[90vh] overflow-y-auto overflow-x-hidden bg-gray-300 rounded-xl flex flex-col gap-4",
        isOver && "ring-2 ring-gray-400 ring-inset",
        "scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-300"
      )}
    >
      <header
        className={cn(
          "w-full",
          getColumnColor(columnTitle),
          "flex justify-between items-center py-2 px-4 rounded-t-xl"
        )}
      >
        <h2 className="text-white text-xl font-bold capitalize">
          <span>{columnTitle}</span>
          <span className="text-white text-lg font-medium ml-2 py-0.5 px-2 bg-gray-300/50 shadow-xs rounded-sm">
            {tasks?.length ?? 0}
          </span>
        </h2>
        <button
          onClick={handleAddTask}
          className="bg-white text-black h-6 w-6 rounded-md flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors"
        >
          <Plus className="h-4 w-4" />
        </button>
      </header>
      <div className="w-full px-4">
        <button
          onClick={handleAddTask}
          className="bg-white text-black rounded-md max-w-fit px-2 py-2 flex items-center shadow-sm cursor-pointer hover:bg-gray-100 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span className="text-sm font-medium ml-2">Add Card</span>
        </button>
      </div>
      <div className="flex flex-col gap-4 p-4">
        {tasks?.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            stripColor={stripColor}
            handleDeleteTask={deleteTask}
            showDeleteButton={!isDoneColumn}
          />
        ))}
      </div>
    </div>
  );
}

export default Column;
