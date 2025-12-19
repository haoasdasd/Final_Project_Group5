import axios from "./axios";

export type Task = {
  id: number;
  title: string;
  status: "todo" | "done";
};

export const getTasks = async (): Promise<Task[]> => {
  const res = await axios.get("/tasks");
  return res.data;
};

export const createTask = async (data: Omit<Task, "id">): Promise<Task> => {
  const res = await axios.post("/tasks", data);
  return res.data;
};

export const updateTask = async (task: Task): Promise<Task> => {
  const res = await axios.put(`/tasks/${task.id}`, task);
  return res.data;
};

export const deleteTask = async (id: number): Promise<void> => {
  await axios.delete(`/tasks/${id}`);
};
