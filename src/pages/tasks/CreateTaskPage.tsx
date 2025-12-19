import TaskForm from "@/components/tasks/TaskForm";

export default function CreateTaskPage() {
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Create Task</h1>
      <TaskForm />
    </div>
  );
}
