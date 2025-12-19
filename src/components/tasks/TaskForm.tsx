import { useState } from "react";
import { useCreateTask, useUpdateTask } from "@/hooks/useTasks";

export default function TaskForm({ task }: any) {
  const [title, setTitle] = useState(task?.title || "");
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();

  const submit = (e: any) => {
    e.preventDefault();
    task
      ? updateTask.mutate({ id: task.id, data: { title } })
      : createTask.mutate({ title });
  };

  return (
    <form onSubmit={submit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button>{task ? "Update" : "Create"}</button>
    </form>
  );
}
