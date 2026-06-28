import { Router, Request, Response, NextFunction } from "express";
import { getIsMongoConnected } from "../config/db.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";

const checkDbConnection = (req: Request, res: Response, next: NextFunction): void => {
  if (!getIsMongoConnected()) {
    res.status(503).json({
      message: "Database offline. Please check your connection or database configuration."
    });
    return;
  }
  next();
};

const router = Router();

router.use(checkDbConnection);
router.use(requireAuth as any); // Protect all task routes

router.get("/", getTasks as any);
router.get("/:id", getTaskById as any);
router.post("/", createTask as any);
router.put("/:id", updateTask as any);
router.delete("/:id", deleteTask as any);

export default router;
