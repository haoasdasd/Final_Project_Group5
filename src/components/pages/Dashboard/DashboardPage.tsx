import { useQuery } from "@tanstack/react-query";
import { taskApi, type Task } from "@/api/task.api";
import TaskTable from "@/components/tasks/TaskTable";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const STATUS_COLORS: Record<Task["status"], string> = {
  todo: "#CBD5E1",
  in_progress: "#FACC15",
  done: "#34D399",
};

export default function DashboardPage() {
  const { data: tasks = [], refetch } = useQuery<Task[]>({
    queryKey: ["tasks"],
    queryFn: async () => {
      const res = await taskApi.getAll();
      return res.data;
    },
  });

  const total = tasks.length;
  const todoCount = tasks.filter((t) => t.status === "todo").length;
  const inProgressCount = tasks.filter((t) => t.status === "in_progress").length;
  const doneCount = tasks.filter((t) => t.status === "done").length;

  const pieData = [
    { name: "Todo", value: todoCount, color: STATUS_COLORS.todo },
    { name: "In Progress", value: inProgressCount, color: STATUS_COLORS.in_progress },
    { name: "Done", value: doneCount, color: STATUS_COLORS.done },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}


      {/* Main content */}
      <main className="flex-1 p-6">
        {/* Navbar */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <div className="text-gray-600">Role: {localStorage.getItem("role")}</div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow p-4 text-center">
            <div className="text-gray-500 font-medium">Total Tasks</div>
            <div className="text-2xl font-bold mt-2">{total}</div>
          </div>
          <div className="bg-white rounded-xl shadow p-4 text-center">
            <div className="text-gray-500 font-medium">Todo</div>
            <div className="text-2xl font-bold mt-2">{todoCount}</div>
          </div>
          <div className="bg-white rounded-xl shadow p-4 text-center">
            <div className="text-gray-500 font-medium">In Progress</div>
            <div className="text-2xl font-bold mt-2">{inProgressCount}</div>
          </div>
          <div className="bg-white rounded-xl shadow p-4 text-center">
            <div className="text-gray-500 font-medium">Done</div>
            <div className="text-2xl font-bold mt-2">{doneCount}</div>
          </div>
        </div>

        {/* PieChart */}
        <div className="bg-white rounded-xl shadow p-4 mb-6 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                label
                outerRadius={100}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Task Table */}
        <TaskTable tasks={tasks} onReload={refetch} />
      </main>
    </div>
  );
}
