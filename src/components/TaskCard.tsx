import { Trash2 } from "lucide-react";
import { type Task } from "../models/task";
import { cn } from "../utils/cn";
import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

function TaskCard({
  task,
  stripColor,
  handleDeleteTask,
  showDeleteButton = true,
}: {
  task: Task;
  stripColor: string;
  handleDeleteTask: (id: string) => void;
  showDeleteButton?: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: task.id,
    });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="w-full h-24 bg-white shadow-sm rounded-md flex justify-between items-start gap-2 px-1 py-1 cursor-grab active:cursor-grabbing"
    >
      <div className={cn("w-2 rounded-md h-full", stripColor)}></div>
      <div className="w-full h-full flex justify-around items-start py-2 pr-2">
        <div className="w-full h-full">
          <h3 className="text-black font-bold">{task.title}</h3>
          <p className="text-black text-sm">{task.description || ""}</p>
        </div>
        {showDeleteButton && (
          <div className="shrink-0">
            <button
              className="bg-none m-0 p-0 flex items-center justify-center cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteTask(task.id);
              }}
              onMouseDown={(e) => e.stopPropagation()}
            >
              <Trash2 className="h-5 w-5 text-red-500" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskCard;
