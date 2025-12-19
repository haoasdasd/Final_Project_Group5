import { useDashboardStats } from "@/hooks/useDashboardStats";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { TaskStatusChart } from "@/components/dashboard/TaskStatusChart";

export default function DashboardPage() {
  const { data, isLoading, error } = useDashboardStats();

  if (isLoading)
    return (
      <div className="p-6">
        <p className="text-muted-foreground">⏳ Đang tải thống kê...</p>
      </div>
    );

  if (error)
    return (
      <div className="p-6">
        <p className="text-red-600 font-medium">
          ❌ Lỗi tải dữ liệu: {(error as any).message}
        </p>
      </div>
    );

  if (!data)
    return (
      <div className="p-6">
        <p>⚠ Không có dữ liệu thống kê!</p>
      </div>
    );

  return (
    <div className="space-y-8 p-6">
      <h1 className="text-2xl font-semibold tracking-wide">
        Dashboard thống kê Task
      </h1>

      {/* CARD thống kê */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatsCard label="Tổng task" value={data.total ?? 0} />
        <StatsCard label="Hoàn thành" value={data.completed ?? 0} />
        <StatsCard label="Đang xử lý" value={data.processing ?? 0} />
        <StatsCard label="Quá hạn" value={data.overdue ?? 0} />
      </div>

      {/* Biểu đồ trạng thái */}
      <div className="max-w-lg">
        <TaskStatusChart
          completed={data.completed ?? 0}
          processing={data.processing ?? 0}
          overdue={data.overdue ?? 0}
        />
      </div>
    </div>
  );
}
