import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { taskApi, type Task } from "@/api/task.api";

export type TaskFormProps = {
  task?: Task;
  onSuccess: () => void;
  onClose: () => void;
};

export default function TaskForm({ task, onSuccess, onClose }: TaskFormProps) {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || "");
    }
  }, [task]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (task) {
        await taskApi.update(task.id, { title, description });
      } else {
        await taskApi.create({ title, description });
      }

      toast.success(`Task ${task ? "updated" : "created"} successfully`);
      onSuccess(); // reload parent
      onClose();   // đóng form
    } catch (err: any) {
      console.error(err.response?.data || err.message || err);
      toast.error("Failed to save task.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md rounded-xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">
          {task ? "Edit Task" : "Create Task"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full px-4 py-2 border rounded-lg"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            className="w-full px-4 py-2 border rounded-lg"
            placeholder="Description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              {task ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
