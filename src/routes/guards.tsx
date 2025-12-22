import { Navigate } from "react-router-dom";
import type { JSX } from "react";

export function PrivateRoute({ children }: { children: JSX.Element }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

export function AdminRoute({ children }: { children: JSX.Element }) {
  const role = localStorage.getItem("role");
  return role === "admin" ? children : <Navigate to="/tasks" replace />;
}
