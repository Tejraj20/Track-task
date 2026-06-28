import { Response } from "express";
import { taskService } from "../services/taskService.js";
import { catchAsync } from "../utils/catchAsync.js";
import { AuthenticatedRequest } from "../middleware/authMiddleware.js";

// @desc    Get all tasks for the logged in user with optional filtering & sorting
// @route   GET /api/tasks
// @access  Private
export const getTasks = catchAsync(async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  const { search, status, priority, category, sortBy, sortOrder } = req.query;
  const userId = req.user!.uid;

  const tasks = await taskService.getAllTasks({
    userId,
    search: typeof search === "string" ? search : undefined,
    status: typeof status === "string" ? status : undefined,
    priority: typeof priority === "string" ? priority : undefined,
    category: typeof category === "string" ? category : undefined,
    sortBy: typeof sortBy === "string" ? sortBy : undefined,
    sortOrder: sortOrder === "asc" || sortOrder === "desc" ? sortOrder : undefined,
  });

  res.status(200).json(tasks);
});

// @desc    Get a single task by ID for the logged in user
// @route   GET /api/tasks/:id
// @access  Private
export const getTaskById = catchAsync(async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  const { id } = req.params;
  const userId = req.user!.uid;
  const task = await taskService.getTaskById(id, userId);

  if (!task) {
    res.status(404).json({ message: `Task with id ${id} not found` });
    return;
  }

  res.status(200).json(task);
});

// @desc    Create a new task for the logged in user
// @route   POST /api/tasks
// @access  Private
export const createTask = catchAsync(async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  const { title, description, priority, status, category, progress, dueDate } = req.body;
  const userId = req.user!.uid;

  // Basic validation
  if (!title || !description) {
    res.status(400).json({ message: "Task title and description are required." });
    return;
  }

  const newTask = await taskService.createTask({
    title,
    description,
    priority: priority || "Medium",
    status: status || "Todo",
    category: category || "Work",
    progress: typeof progress === "number" ? progress : 0,
    dueDate,
    userId,
  });

  res.status(201).json(newTask);
});

// @desc    Update an existing task for the logged in user
// @route   PUT /api/tasks/:id
// @access  Private
export const updateTask = catchAsync(async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  const { id } = req.params;
  const { title, description, priority, status, category, progress, dueDate } = req.body;
  const userId = req.user!.uid;

  const updatedTask = await taskService.updateTask(id, {
    title,
    description,
    priority,
    status,
    category,
    progress,
    dueDate,
  }, userId);

  if (!updatedTask) {
    res.status(404).json({ message: `Task with id ${id} not found` });
    return;
  }

  res.status(200).json(updatedTask);
});

// @desc    Delete a task for the logged in user
// @route   DELETE /api/tasks/:id
// @access  Private
export const deleteTask = catchAsync(async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  const { id } = req.params;
  const userId = req.user!.uid;
  const isDeleted = await taskService.deleteTask(id, userId);

  if (!isDeleted) {
    res.status(404).json({ message: `Task with id ${id} not found` });
    return;
  }

  res.status(200).json({ success: true, message: "Task successfully deleted" });
});
