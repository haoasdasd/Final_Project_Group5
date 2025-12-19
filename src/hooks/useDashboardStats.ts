import { useQuery } from "@tanstack/react-query";
import { fetchDashboardStats } from "@/api/dashboard.api";

export const useDashboardStats = () =>
  useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: fetchDashboardStats,
  });
