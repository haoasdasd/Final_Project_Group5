import axiosClient from "./axios";

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: "todo" | "in_progress" | "done";
}

export const taskApi = {
  // GET /api/tasks
  getAll() {
    return axiosClient.get<Task[]>("/api/tasks");
  },

  // GET /api/tasks/:id
  getById(id: string) {
    return axiosClient.get<Task>(`/api/tasks/${id}`);
  },

  // POST /api/tasks (admin only)
  create(data: { title: string; description?: string }) {
    return axiosClient.post<Task>("/api/tasks", data);
  },

  // PUT /api/tasks/:id (admin only)
  update(id: string, data: Partial<Task>) {
    return axiosClient.put<Task>(`/api/tasks/${id}`, data);
  },

  // PUT /api/tasks/:id/status (user or admin)
  updateStatus(id: string, status: Task["status"]) {
    return axiosClient.put<Task>(`/api/tasks/${id}/status`, { status });
  },

  // DELETE /api/tasks/:id (admin only)
  delete(id: string) {
    return axiosClient.delete<{ message: string }>(`/api/tasks/${id}`);
  },
};
