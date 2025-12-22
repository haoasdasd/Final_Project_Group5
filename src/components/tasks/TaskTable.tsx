import { type Task, taskApi } from "@/api/task.api";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { toast } from "react-hot-toast";
import TaskForm from "./TaskForm";

interface Props {
  tasks: Task[];
  onReload: () => void;
}

export default function TaskTable({ tasks, onReload }: Props) {
  const { role } = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this task?")) return;
    try {
      await taskApi.delete(id);
      toast.success("Task deleted");
      onReload();
    } catch {
      toast.error("You are not allowed to delete this task.");
    }
  };

  const handleStatusChange = async (task: Task, newStatus: Task["status"]) => {
    if (task.status === newStatus) return;
    try {
      if (role === "admin") await taskApi.update(task.id, { status: newStatus });
      else await taskApi.updateStatus(task.id, newStatus);
      toast.success("Status updated");
      onReload();
    } catch {
      toast.error("You are not allowed to change this task's status.");
    }
  };

  const statusOptions: Task["status"][] = ["todo", "in_progress", "done"];
  const statusColor = {
    todo: "bg-gray-200 text-gray-800",
    in_progress: "bg-yellow-200 text-yellow-800",
    done: "bg-green-200 text-green-800",
  };

  return (
    <div className="bg-white rounded-xl shadow border overflow-x-auto p-4 space-y-4">
      {role === "admin" && (
        <button
          onClick={() => { setEditTask(null); setShowForm(true); }}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          + New Task
        </button>
      )}

      <table className="w-full text-sm">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="px-4 py-3 text-left">Title</th>
            <th className="px-4 py-3 text-left">Description</th>
            <th className="px-4 py-3 text-center">Status</th>
            {role === "admin" && <th className="px-4 py-3 text-right">Actions</th>}
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr key={task.id} className="border-t hover:bg-gray-50 transition">
              <td className="px-4 py-3 font-medium text-gray-800">{task.title}</td>
              <td className="px-4 py-3 text-gray-600">{task.description || "-"}</td>
              <td className="px-4 py-3 text-center">
                <select
                  value={task.status}
                  onChange={(e) =>
                    handleStatusChange(task, e.target.value as Task["status"])
                  }
                  className={`border rounded px-2 py-1 text-sm ${statusColor[task.status]} cursor-pointer`}
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status.replace("_", " ").toUpperCase()}
                    </option>
                  ))}
                </select>
              </td>
              {role === "admin" && (
                <td className="px-4 py-3 text-right space-x-2">
                  <button
                    onClick={() => { setEditTask(task); setShowForm(true); }}
                    className="px-3 py-1 text-yellow-600 border border-yellow-500 rounded-lg hover:bg-yellow-50 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(task.id)}
                    className="px-3 py-1 text-red-600 border border-red-500 rounded-lg hover:bg-red-50 transition"
                  >
                    Delete
                  </button>
                </td>
              )}
            </tr>
          ))}

          {tasks.length === 0 && (
            <tr>
              <td colSpan={role === "admin" ? 4 : 3} className="px-4 py-6 text-center text-gray-500">
                No tasks found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {showForm && (
        <TaskForm
          task={editTask || undefined}
          onSuccess={() => { onReload(); }}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
