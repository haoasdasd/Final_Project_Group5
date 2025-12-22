import { useParams } from "react-router-dom";
import { useTasks } from "@/hooks/useTasks";
import TaskForm from "@/components/tasks/TaskForm";

export default function EditTaskPage() {
  const { id } = useParams();
  const { data: tasks = [], isLoading } = useTasks();

  if (isLoading) return <p className="text-gray-500">Loading...</p>;

  const task = tasks.find((t) => t.id === id);
  if (!task) return <p className="text-red-500">Task not found</p>;

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Edit Task</h1>
      <TaskForm task={task} onSuccess={function (): void {
        throw new Error("Function not implemented.");
      } } onClose={function (): void {
        throw new Error("Function not implemented.");
      } } />
    </div>
  );
}
