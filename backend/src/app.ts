import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import taskRoutes from "./routes/task.routes";
import { CORS_ORIGIN } from "./config/env";

const app = express();

app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api/tasks", taskRoutes);

export default app;
