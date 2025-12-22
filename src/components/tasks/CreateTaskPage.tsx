import TaskForm from "@/components/tasks/TaskForm";
import { useNavigate } from "react-router-dom";

export default function CreateTaskPage() {
  const navigate = useNavigate();

  return (
    <TaskForm
      onSuccess={() => navigate("/tasks")} // sau khi tạo task xong
      onClose={() => navigate("/tasks")}   // khi nhấn Cancel
    />
  );
}
