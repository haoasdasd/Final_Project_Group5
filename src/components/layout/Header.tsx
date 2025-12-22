import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          Enterprise Task
        </Link>

        {/* Menu desktop */}
        <nav className="hidden md:flex gap-6 items-center">
          <Link className="hover:text-blue-600 transition" to="/tasks">
            Tasks
          </Link>
          {role === "admin" && (
            <Link className="hover:text-blue-600 transition" to="/tasks/create">
              Create Task
            </Link>
          )}
          {token ? (
            <button
              onClick={handleLogout}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Logout
            </button>
          ) : (
            <Link
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              to="/login"
            >
              Login
            </Link>
          )}
        </nav>

        {/* Mobile menu toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-700 focus:outline-none"
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <nav className="md:hidden bg-white shadow-lg flex flex-col px-6 py-4 gap-4">
          <Link to="/tasks">Tasks</Link>
          {role === "admin" && <Link to="/tasks/create">Create Task</Link>}
          {token ? (
            <button onClick={handleLogout} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
              Logout
            </button>
          ) : (
            <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg">
              Login
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}
