import { TaskModel, ITask } from "../models/Task.js";

export const taskService = {
  async getAllTasks(filters: {
    userId: string;
    search?: string;
    status?: string;
    priority?: string;
    category?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
  }): Promise<ITask[]> {
    const query: any = { userId: filters.userId };
    
    if (filters.search) {
      query.$and = [
        { userId: filters.userId },
        {
          $or: [
            { title: { $regex: filters.search, $options: "i" } },
            { description: { $regex: filters.search, $options: "i" } },
          ]
        }
      ];
    }
    
    if (filters.status) {
      query.status = filters.status;
    }
    if (filters.priority) {
      query.priority = filters.priority;
    }
    if (filters.category) {
      query.category = filters.category;
    }

    let sortOptions: any = {};
    const sortField = filters.sortBy || "createdAt";
    const sortOrderVal = filters.sortOrder === "asc" ? 1 : -1;

    // For standard database sorting
    if (sortField !== "priority") {
      sortOptions[sortField] = sortOrderVal;
    }

    const tasks = await TaskModel.find(query).sort(sortField !== "priority" ? sortOptions : {}).exec();
    
    let result = tasks.map(t => ({
      id: t._id.toString(),
      title: t.title,
      description: t.description,
      priority: t.priority,
      status: t.status,
      category: t.category || "Work",
      progress: t.progress ?? 0,
      dueDate: t.dueDate,
      userId: t.userId,
      createdAt: (t as any).createdAt,
      updatedAt: (t as any).updatedAt,
    }));

    // Perform accurate priority in-memory sorting if requested
    if (sortField === "priority") {
      const priorityWeights = { Low: 1, Medium: 2, High: 3 };
      result.sort((a, b) => {
        const valA = priorityWeights[a.priority] || 0;
        const valB = priorityWeights[b.priority] || 0;
        return (valA - valB) * sortOrderVal;
      });
    }

    return result;
  },

  async getTaskById(id: string, userId: string): Promise<ITask | null> {
    try {
      const t = await TaskModel.findOne({ _id: id, userId }).exec();
      if (!t) return null;
      return {
        id: t._id.toString(),
        title: t.title,
        description: t.description,
        priority: t.priority,
        status: t.status,
        category: t.category || "Work",
        progress: t.progress ?? 0,
        dueDate: t.dueDate,
        userId: t.userId,
        createdAt: (t as any).createdAt,
        updatedAt: (t as any).updatedAt,
      };
    } catch (err) {
      return null; // Invalid Mongo ObjectId or connection issue
    }
  },

  async createTask(data: Partial<ITask> & { userId: string }): Promise<ITask> {
    const task = new TaskModel({
      title: data.title,
      description: data.description,
      priority: data.priority,
      status: data.status,
      category: data.category,
      progress: data.progress,
      dueDate: data.dueDate,
      userId: data.userId,
    });
    const saved = await task.save();
    return {
      id: saved._id.toString(),
      title: saved.title,
      description: saved.description,
      priority: saved.priority,
      status: saved.status,
      category: saved.category || "Work",
      progress: saved.progress ?? 0,
      dueDate: saved.dueDate,
      userId: saved.userId,
      createdAt: (saved as any).createdAt,
      updatedAt: (saved as any).updatedAt,
    };
  },

  async updateTask(id: string, data: Partial<ITask>, userId: string): Promise<ITask | null> {
    try {
      const updated = await TaskModel.findOneAndUpdate(
        { _id: id, userId },
        {
          title: data.title,
          description: data.description,
          priority: data.priority,
          status: data.status,
          category: data.category,
          progress: data.progress,
          dueDate: data.dueDate,
        },
        { new: true, runValidators: true }
      ).exec();

      if (!updated) return null;
      return {
        id: updated._id.toString(),
        title: updated.title,
        description: updated.description,
        priority: updated.priority,
        status: updated.status,
        category: updated.category || "Work",
        progress: updated.progress ?? 0,
        dueDate: updated.dueDate,
        userId: updated.userId,
        createdAt: (updated as any).createdAt,
        updatedAt: (updated as any).updatedAt,
      };
    } catch (err) {
      throw err;
    }
  },

  async deleteTask(id: string, userId: string): Promise<boolean> {
    try {
      const result = await TaskModel.findOneAndDelete({ _id: id, userId }).exec();
      return result !== null;
    } catch (err) {
      return false;
    }
  },
};
