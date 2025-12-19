import { useParams } from "react-router-dom";
import { useTasksQuery } from "@/hooks/useTasks";

export default function TaskDetailPage() {
  const { id } = useParams();
  const { data } = useTasksQuery();

  const task = data?.find((t: any) => t.id === id);
  if (!task) return <p>Not found</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">{task.title}</h1>
      <p>Status: {task.status}</p>
    </div>
  );
}
