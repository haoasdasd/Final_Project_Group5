import api from "./api";

export const taskService = {
  createTask: async (title: string, description: string, priority: string, dueDate: string) => {
    const payload = {
      title,
      description,
      priority,
      dueDate,
    };
    
    //gửi qua backend
    const response = await api.post("/tasks", payload);
    return response.data;
  },
};