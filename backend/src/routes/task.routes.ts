import { Router } from "express";
import { createTask, getTasks, updateTask, deleteTask } from "../controllers/task.controller";
import { getTaskStats } from "../controllers/task.controller"; 
import { authenticateJWT, authorizeRoles } from "../middlewares/auth";

const router = Router();

router.get("/", authenticateJWT, getTasks);
router.get("/stats", authenticateJWT, getTaskStats);

router.post("/", authenticateJWT, authorizeRoles("admin"), createTask);
router.put("/:id", authenticateJWT, authorizeRoles("admin"), updateTask);
router.delete("/:id", authenticateJWT, authorizeRoles("admin"), deleteTask);

export default router;
