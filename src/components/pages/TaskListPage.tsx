import { useTasks } from "@/hooks/useTasks";
import { useState } from "react";
import TaskTable from "@/components/tasks/TaskTable";

export default function TaskListPage() {
  const { data: tasks = [], isLoading, refetch } = useTasks();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  // Lọc theo search
  const filtered = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const data = filtered.slice((page - 1) * pageSize, page * pageSize);

  if (isLoading) return <p className="p-6 text-gray-500">Loading tasks...</p>;

  return (
    <div className="p-6 space-y-4 min-h-screen bg-gray-50">
      <div className="flex justify-between items-center">
        <input
          placeholder="Search task..."
          className="px-4 py-2 border rounded-lg w-64 focus:ring-1 focus:ring-blue-400 outline-none"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
        <span className="text-sm text-gray-500">
          Page {page} of {totalPages}
        </span>
      </div>

      <TaskTable tasks={data} onReload={refetch} />

      {/* Pagination */}
      <div className="flex justify-end gap-2 mt-2">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100 transition"
        >
          Prev
        </button>
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-100 transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}
