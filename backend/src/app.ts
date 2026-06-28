import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import taskRoutes from "./routes/taskRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { errorHandler } from "./middleware/errorMiddleware.js";
import { getIsMongoConnected } from "./config/db.js";

dotenv.config();

const app = express();

// Security and utility middleware
app.use(
  helmet({
    contentSecurityPolicy: false, // Turned off to prevent preview iframe conflicts
  })
);
app.use(cors());
app.use(express.json());
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

// API Endpoints
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Health and DB status endpoint
app.get("/api/status", (req, res) => {
  res.json({
    status: "online",
    dbConnected: getIsMongoConnected(),
    time: new Date().toISOString(),
  });
});

// Register Global Error Handler
app.use(errorHandler);

export default app;
