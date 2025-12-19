import { Routes, Route, Navigate } from "react-router-dom";
import TaskListPage from "./pages/tasks/TaskListPage";
import CreateTaskPage from "./pages/tasks/CreateTaskPage";
import EditTaskPage from "./pages/tasks/EditTaskPage";
import TaskDetailPage from "./pages/tasks/TaskDetailPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/tasks" />} />
      <Route path="/tasks" element={<TaskListPage />} />
      <Route path="/tasks/create" element={<CreateTaskPage />} />
      <Route path="/tasks/:id/edit" element={<EditTaskPage />} />
      <Route path="/tasks/:id" element={<TaskDetailPage />} />
    </Routes>
  );
}

export default App;
