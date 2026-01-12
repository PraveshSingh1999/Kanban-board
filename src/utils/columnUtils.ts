export function getColumnColor(columnTitle: string): string {
  const lowerTitle = columnTitle.toLowerCase();
  if (lowerTitle === "todo") return "bg-blue-500";
  if (lowerTitle === "in progress") return "bg-orange-500";
  if (lowerTitle === "done") return "bg-green-500";
  return "bg-gray-500";
}

