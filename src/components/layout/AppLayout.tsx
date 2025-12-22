import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function AppLayout() {
  const navigate = useNavigate();
  const { role, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* SIDEBAR */}
<aside
  className={`bg-white shadow-md w-64 p-4 flex-shrink-0
  ${sidebarOpen ? "block" : "hidden"} md:block`}
>
  <div className="text-2xl font-bold mb-6">Task Manager</div>
  <nav className="space-y-2">
  {role === "admin" && (  
    <button 
      onClick={() => navigate("/dashboard")}
      className="w-full text-left p-2 rounded hover:bg-gray-100 font-medium"
    >
      Dashboard
    </button>
)}
    {role === "admin" && (
      <button
        onClick={() => navigate("/users")}
        className="w-full text-left p-2 rounded hover:bg-gray-100 font-medium"
      >
        User Management
      </button>
    )}

    <button
      onClick={() => navigate("/tasks")}
      className="w-full text-left p-2 rounded hover:bg-gray-100 font-medium"
    >
      Tasks
    </button>
  </nav>
</aside>


      {/* MAIN */}
      <div className="flex-1 flex flex-col">
        {/* HEADER */}
        <header className="h-14 bg-white border-b flex items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden text-gray-600 hover:text-gray-900"
            >
              ☰
            </button>
            <h1
              onClick={() => navigate("/dashboard")}
              className="text-lg font-semibold text-blue-600 cursor-pointer"
            >
              Task Manager
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {role === "admin" && (
              <button
                onClick={() => navigate("/tasks/create")}
                className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                + New Task
              </button>
            )}

            <button
              onClick={() => {
                logout();
                window.location.href = "/login"; // đảm bảo redirect
              }}
              className="text-sm text-gray-600 hover:text-red-600"
            >
              Logout
            </button>
          </div>
        </header>

        {/* CONTENT */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>

        {/* FOOTER */}
        <footer className="h-10 bg-white border-t flex items-center justify-center text-sm text-gray-400">
          © 2025 Group 5 – Internship Project
        </footer>
      </div>
    </div>
  );
}
