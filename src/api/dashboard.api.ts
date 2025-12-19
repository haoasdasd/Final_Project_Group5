import api from "@/services/axios.config";

export const fetchDashboardStats = async () => {
  const res = await api.get("/tasks/stats");
  return res.data;
};
