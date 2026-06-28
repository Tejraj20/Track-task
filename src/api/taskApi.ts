import axiosInstance from "./axiosInstance";
import { Task } from "../types";

export interface TaskFilters {
  search?: string;
  status?: string;
  priority?: string;
  category?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export const taskApi = {
  /**
   * Fetches the database status of the backend
   */
  async getStatus(): Promise<{ status: string; dbConnected: boolean; time: string }> {
    const res = await axiosInstance.get("/api/status");
    return res.data;
  },

  /**
   * Fetches all tasks matching the specified filters
   */
  async getTasks(filters: TaskFilters = {}): Promise<Task[]> {
    const params = new URLSearchParams();
    if (filters.search) params.append("search", filters.search);
    if (filters.status) params.append("status", filters.status);
    if (filters.priority) params.append("priority", filters.priority);
    if (filters.category) params.append("category", filters.category);
    if (filters.sortBy) params.append("sortBy", filters.sortBy);
    if (filters.sortOrder) params.append("sortOrder", filters.sortOrder);

    const res = await axiosInstance.get(`/api/tasks?${params.toString()}`);
    return res.data;
  },

  /**
   * Fetches a single task by ID
   */
  async getTaskById(id: string): Promise<Task> {
    const res = await axiosInstance.get(`/api/tasks/${id}`);
    return res.data;
  },

  /**
   * Creates a new task
   */
  async createTask(taskData: Partial<Task>): Promise<Task> {
    const res = await axiosInstance.post("/api/tasks", taskData);
    return res.data;
  },

  /**
   * Updates an existing task
   */
  async updateTask(id: string, taskData: Partial<Task>): Promise<Task> {
    const res = await axiosInstance.put(`/api/tasks/${id}`, taskData);
    return res.data;
  },

  /**
   * Deletes a task by ID
   */
  async deleteTask(id: string): Promise<{ success: boolean; message: string }> {
    const res = await axiosInstance.delete(`/api/tasks/${id}`);
    return res.data;
  },
};
