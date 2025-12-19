import { useParams } from "react-router-dom";
import { useTasksQuery } from "@/hooks/useTasks";
import TaskForm from "@/components/tasks/TaskForm";

export default function EditTaskPage() {
  const { id } = useParams();
  const { data } = useTasksQuery();

  const task = data?.find((t: any) => t.id === id);
  if (!task) return <p>Not found</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Edit Task</h1>
      <TaskForm task={task} />
    </div>
  );
}
