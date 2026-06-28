import { useState, useEffect, useMemo, useCallback } from "react";
import { useToast } from "../components/common/Toast";
import { Task, DashboardStats, TaskActivity } from "../types";
import { taskApi, TaskFilters } from "../api/taskApi";

export function useTasks(isAuthenticated: boolean) {
  const toast = useToast();

  // Core States
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorState, setErrorState] = useState<string | null>(null);

  // Database Connection Status State
  const [dbStatus, setDbStatus] = useState({
    connected: false,
    type: "Checking...",
    status: "loading",
  });

  // Recent Activity State
  const [activities, setActivities] = useState<TaskActivity[]>(() => {
    try {
      const stored = localStorage.getItem("task_tracker_activities");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Filter and Search States
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [priorityFilter, setPriorityFilter] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Debounce search input to avoid keypress network spam
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Activity logger helper
  const addActivity = useCallback((taskTitle: string, action: TaskActivity["action"], details?: string) => {
    const newActivity: TaskActivity = {
      id: Math.random().toString(36).substring(2, 9),
      taskTitle,
      action,
      details,
      timestamp: new Date().toISOString(),
    };
    setActivities((prev) => {
      const updated = [newActivity, ...prev].slice(0, 30);
      localStorage.setItem("task_tracker_activities", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const handleClearActivities = useCallback(() => {
    setActivities([]);
    localStorage.removeItem("task_tracker_activities");
    toast.success("Activity log cleared!");
  }, [toast]);

  // Fetch Database Status
  const fetchDBStatus = useCallback(async () => {
    try {
      const data = await taskApi.getStatus();
      setDbStatus({
        connected: data.dbConnected,
        type: data.dbConnected ? "MongoDB Connected" : "MongoDB Offline",
        status: "online",
      });
    } catch (err) {
      console.error("Failed to fetch database status:", err);
      setDbStatus({
        connected: false,
        type: "Backend Offline",
        status: "offline",
      });
    }
  }, []);

  // Fetch Tasks with Current Filter state
  const fetchTasks = useCallback(async (showToast = false) => {
    setIsLoading(true);
    setErrorState(null);
    try {
      const filters: TaskFilters = {
        sortBy,
        sortOrder,
      };
      if (debouncedSearch) filters.search = debouncedSearch;
      if (statusFilter) filters.status = statusFilter;
      if (priorityFilter) filters.priority = priorityFilter;
      if (categoryFilter) filters.category = categoryFilter;

      const data = await taskApi.getTasks(filters);
      setTasks(Array.isArray(data) ? data : []);

      if (showToast) {
        toast.success("Tasks synchronized successfully!");
      }
    } catch (err: any) {
      console.error("Error fetching tasks:", err);
      setTasks([]);
      setErrorState(err.message || "Unreachable REST Endpoint. Ensure server is active.");
      toast.error("Failed to connect to the backend server.");
    } finally {
      setIsLoading(false);
    }
  }, [debouncedSearch, statusFilter, priorityFilter, categoryFilter, sortBy, sortOrder, toast]);

  // Initial boot load
  useEffect(() => {
    if (isAuthenticated) {
      fetchDBStatus();
      fetchTasks();
    }
  }, [isAuthenticated, fetchDBStatus, fetchTasks]);

  // Statistics Calculation
  const stats = useMemo<DashboardStats>(() => {
    const safeTasks = Array.isArray(tasks) ? tasks : [];
    if (safeTasks.length === 0) {
      return {
        total: 0,
        todo: 0,
        inProgress: 0,
        completed: 0,
        highPriority: 0,
        mediumPriority: 0,
        lowPriority: 0,
        completionRate: 0,
        completedToday: 0,
        overdue: 0,
        dueToday: 0,
        weeklyProductivity: 0,
      };
    }

    const todayStr = new Date().toISOString().split("T")[0];
    const todayDateStr = new Date().toDateString();

    const total = safeTasks.length;
    const todo = safeTasks.filter((t) => t.status === "Todo").length;
    const inProgress = safeTasks.filter((t) => t.status === "In Progress").length;
    const completed = safeTasks.filter((t) => t.status === "Completed").length;
    const highPriority = safeTasks.filter((t) => t.priority === "High").length;
    const mediumPriority = safeTasks.filter((t) => t.priority === "Medium").length;
    const lowPriority = safeTasks.filter((t) => t.priority === "Low").length;
    const completionRate = total > 0 ? (completed / total) * 100 : 0;

    // Completed Today calculation
    const completedToday = safeTasks.filter((t) => {
      if (t.status !== "Completed") return false;
      // If updatedAt exists, check if it's today. Fallback to createdAt or today if not specified
      const dateToCheck = t.updatedAt || t.createdAt;
      if (!dateToCheck) return true; // Treat as completed today if status is completed and no date exists
      return new Date(dateToCheck).toDateString() === todayDateStr;
    }).length;

    // Overdue calculation
    const overdue = safeTasks.filter((t) => {
      if (t.status === "Completed") return false;
      return t.dueDate < todayStr;
    }).length;

    // Due Today calculation
    const dueToday = safeTasks.filter((t) => {
      return t.dueDate === todayStr;
    }).length;

    // Weekly Productivity calculation
    const last7Days = new Date();
    last7Days.setDate(last7Days.getDate() - 7);
    const weeklyProductivity = safeTasks.filter((t) => {
      if (t.status !== "Completed") return false;
      const dateToCheck = t.updatedAt || t.createdAt;
      if (!dateToCheck) return true;
      return new Date(dateToCheck) >= last7Days;
    }).length;

    return {
      total,
      todo,
      inProgress,
      completed,
      highPriority,
      mediumPriority,
      lowPriority,
      completionRate,
      completedToday,
      overdue,
      dueToday,
      weeklyProductivity,
    };
  }, [tasks]);

  // Clear filters helper
  const handleClearFilters = useCallback(() => {
    setSearch("");
    setStatusFilter("");
    setPriorityFilter("");
    setCategoryFilter("");
    toast.info("All search criteria and filters cleared.");
  }, [toast]);

  // Create or Update task
  const handleCreateOrUpdateTask = useCallback(async (taskToEdit: Task | null, taskData: Partial<Task>) => {
    setIsSubmitting(true);
    try {
      // Auto-set progress on status transitions if not manually set
      let finalData = { ...taskData };
      if (finalData.status === "Completed" && (finalData.progress === undefined || finalData.progress < 100)) {
        finalData.progress = 100;
      } else if (finalData.status === "Todo" && finalData.progress === 100) {
        finalData.progress = 0;
      }

      if (taskToEdit) {
        // Edit Mode
        const updated = await taskApi.updateTask(taskToEdit.id, finalData);
        setTasks((prev) => {
          const safePrev = Array.isArray(prev) ? prev : [];
          return safePrev.map((t) => (t.id === taskToEdit.id ? updated : t));
        });
        addActivity(
          updated.title,
          "updated",
          `Status: ${updated.status} | Priority: ${updated.priority} | Progress: ${updated.progress}%`
        );
        toast.success("Task updated successfully!");
      } else {
        // Create Mode
        const created = await taskApi.createTask(finalData);
        setTasks((prev) => {
          const safePrev = Array.isArray(prev) ? prev : [];
          return [created, ...safePrev];
        });
        addActivity(
          created.title,
          "created",
          `Category: ${created.category} | Priority: ${created.priority}`
        );
        toast.success("Task created successfully!");
      }
    } catch (err: any) {
      console.error("Failed to save task:", err);
      toast.error(err.message || "Failed to complete form action.");
      throw err; // Re-throw to handle modal close if desired
    } finally {
      setIsSubmitting(false);
    }
  }, [addActivity, toast]);

  // Delete task
  const handleDeleteTask = useCallback(async (taskId: string) => {
    setIsSubmitting(true);
    try {
      const safeTasks = Array.isArray(tasks) ? tasks : [];
      const task = safeTasks.find((t) => t.id === taskId);
      if (!task) return;
      const title = task.title;

      await taskApi.deleteTask(taskId);
      setTasks((prev) => {
        const safePrev = Array.isArray(prev) ? prev : [];
        return safePrev.filter((t) => t.id !== taskId);
      });
      addActivity(title, "deleted", "Permanently removed from tracker");

      // Undo function definition
      const handleUndoDelete = async () => {
        try {
          const restoredTask = await taskApi.createTask({
            title: task.title,
            description: task.description,
            status: task.status,
            priority: task.priority,
            dueDate: task.dueDate,
            progress: task.progress,
            category: task.category,
          });
          setTasks((prev) => {
            const safePrev = Array.isArray(prev) ? prev : [];
            return [restoredTask, ...safePrev];
          });
          addActivity(task.title, "created", "Restored task via Undo action");
          toast.success("Task restored successfully!");
        } catch (restoreErr) {
          console.error("Failed to restore task via Undo:", restoreErr);
          toast.error("Failed to restore deleted task.");
        }
      };

      toast.success(`Deleted task "${title}"`, handleUndoDelete);
    } catch (err: any) {
      console.error("Failed to delete task:", err);
      toast.error(err.message || "Failed to delete task. Please try again.");
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  }, [tasks, addActivity, toast]);

  // Update Status directly from the card
  const handleStatusChange = useCallback(async (id: string, nextStatus: Task["status"]) => {
    try {
      const safeTasks = Array.isArray(tasks) ? tasks : [];
      const task = safeTasks.find((t) => t.id === id);
      if (!task) return;

      // Adjust progress accordingly
      let nextProgress = task.progress;
      if (nextStatus === "Completed") {
        nextProgress = 100;
      } else if (nextStatus === "Todo" && task.progress === 100) {
        nextProgress = 0;
      } else if (nextStatus === "In Progress" && (task.progress === 0 || task.progress === 100)) {
        nextProgress = 30; // default start progress for in-progress
      }

      const updated = await taskApi.updateTask(id, {
        ...task,
        status: nextStatus,
        progress: nextProgress,
      });

      setTasks((prev) => {
        const safePrev = Array.isArray(prev) ? prev : [];
        return safePrev.map((t) => (t.id === id ? updated : t));
      });
      addActivity(
        updated.title,
        "status_changed",
        `Shifted status to ${nextStatus} (${nextProgress}% progress)`
      );
      toast.success(`Task shifted to ${nextStatus}`);
    } catch (err: any) {
      console.error("Quick status transition failed:", err);
      toast.error(err.message || "Failed to transition task status.");
    }
  }, [tasks, addActivity, toast]);

  return {
    tasks,
    isLoading,
    isSubmitting,
    errorState,
    dbStatus,
    stats,
    activities,
    handleClearActivities,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    categoryFilter,
    setCategoryFilter,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    fetchDBStatus,
    fetchTasks,
    handleClearFilters,
    handleCreateOrUpdateTask,
    handleDeleteTask,
    handleStatusChange,
  };
}
