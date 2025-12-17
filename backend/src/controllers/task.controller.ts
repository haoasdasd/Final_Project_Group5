import { Request, Response } from "express";
import * as taskService from "../services/task.service";

// Định nghĩa interface mở rộng
interface AuthenticatedRequest extends Request {
  user?: any; // Hoặc kiểu dữ liệu User của bạn
}

export const createTask = async (req: Request, res: Response) => {
  const { title, description } = req.body;
  
  // Ép kiểu req thành AuthenticatedRequest hoặc any
  const authReq = req as AuthenticatedRequest;

  if (!authReq.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const task = await taskService.createTask({
    title,
    description,
    created_by: authReq.user.id,
  });
  res.status(201).json(task);
};

export const getTasks = async (req: Request, res: Response) => {
  try {
    const tasks = await taskService.getTasks();
    res.status(200).json(tasks);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const updateTask = async (req: Request & { user?: any }, res: Response) => {
  try {
    const task = await taskService.updateTask(req.params.id, req.body);
    res.status(200).json(task);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteTask = async (req: Request & { user?: any }, res: Response) => {
  try {
    const result = await taskService.deleteTask(req.params.id);
    res.status(200).json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};
