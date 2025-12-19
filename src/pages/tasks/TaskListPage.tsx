import { useTasksQuery, useCreateTask, useDeleteTask } from "@/hooks/useTasks";
import { useState } from "react";

export default function TaskListPage() {
  const { data = [], isLoading } = useTasksQuery();
  const createTask = useCreateTask();
  const deleteTask = useDeleteTask();

  const [title, setTitle] = useState("");

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-xl font-bold">Task List</h1>

      {/* CREATE */}
      <div className="flex gap-2">
        <input
          className="border px-2 py-1"
          placeholder="New task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          className="bg-black text-white px-3"
          onClick={() => {
            createTask.mutate({ title, status: "todo" });
            setTitle("");
          }}
        >
          Add
        </button>
      </div>

      {/* LIST */}
      <ul className="space-y-2">
        {data.map((task) => (
          <li
            key={task.id}
            className="flex justify-between border p-2"
          >
            <span>
              {task.title} – {task.status}
            </span>
            <button
              className="text-red-500"
              onClick={() => deleteTask.mutate(task.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
