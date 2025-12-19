import { Request, Response } from "express";
import * as taskService from "../services/task.service";

// mở rộng request để có user trong middleware
export interface AuthRequest extends Request {
  user?: {
    id: string;
    role: string;
  };
}

export const createTask = async (req: AuthRequest, res: Response) => {
  try {
    const { title, description } = req.body;

    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    const task = await taskService.createTask({
      title,
      description,
      created_by: req.user.id,
    });

    return res.status(201).json(task);
  } catch (err: any) {
    return res.status(500).json({ message: err.message });
  }
};

export const getTasks = async (_req: Request, res: Response) => {
  try {
    const tasks = await taskService.getTasks();
    return res.status(200).json(tasks);
  } catch (err: any) {
    return res.status(400).json({ message: err.message });
  }
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  try {
    const updated = await taskService.updateTask(req.params.id, req.body);
    return res.status(200).json(updated);
  } catch (err: any) {
    return res.status(400).json({ message: err.message });
  }
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  try {
    const result = await taskService.deleteTask(req.params.id);
    return res.status(200).json(result);
  } catch (err: any) {
    return res.status(400).json({ message: err.message });
  }
};

export const getTaskStats = async (_req: AuthRequest, res: Response) => {
  try {
    const stats = await taskService.getTaskStatsService();
    return res.status(200).json(stats);
  } catch (err: any) {
    return res.status(500).json({ message: err.message });
  }
};
