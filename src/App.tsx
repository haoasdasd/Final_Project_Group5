import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "@/components/pages/auth/LoginPage";
import RegisterPage from "@/components/pages/auth/RegisterPage";

import TaskListPage from "@/components/pages/TaskListPage";
import CreateTaskPage from "@/components/tasks/CreateTaskPage";
import EditTaskPage from "@/components/tasks/EditTaskPage";

import DashboardPage from "@/components/pages/Dashboard/DashboardPage";
import AppLayout from "@/components/layout/AppLayout";
import { PrivateRoute, AdminRoute } from "@/routes/guards";
import UserManagementPage from "./components/pages/UserManagementPage";

export default function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
    <Routes>
      {/* PUBLIC */}
      <Route
        path="/login"
        element={
          token ? (
            <Navigate to={role === "admin" ? "/dashboard" : "/tasks"} replace />
          ) : (
            <LoginPage />
          )
        }
      />
      <Route
        path="/register"
        element={
          token ? (
            <Navigate to={role === "admin" ? "/dashboard" : "/tasks"} replace />
          ) : (
            <RegisterPage />
          )
        }
      />

      {/* PROTECTED LAYOUT */}
      <Route
        element={
          <PrivateRoute>
            <AppLayout />
          </PrivateRoute>
        }
      >
        {/* Admin Dashboard */}
        <Route
          path="/dashboard"
          element={
            role === "admin" ? (
              <DashboardPage />
            ) : (
              <Navigate to="/tasks" replace />
            )
          }
        />
        <Route
          path="/users"
          element={
            <AdminRoute>
              <UserManagementPage />
            </AdminRoute>
          }
        />

        {/* Tasks */}
        <Route path="/tasks" element={<TaskListPage />} />
        <Route
          path="/tasks/create"
          element={
            <AdminRoute>
              <CreateTaskPage />
            </AdminRoute>
          }
        />
        <Route
          path="/tasks/:id/edit"
          element={
            <AdminRoute>
              <EditTaskPage />
            </AdminRoute>
          }
        />
      </Route>

      {/* ROOT */}
      <Route
        path="/"
        element={
          token ? (
            role === "admin" ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/tasks" replace />
            )
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
