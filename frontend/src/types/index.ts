export interface Task {
  id: string;
  title: string;
  description: string;
  priority: "Low" | "Medium" | "High";
  status: "Todo" | "In Progress" | "Completed";
  category: "Feature" | "Bug" | "Personal" | "Work" | "Design" | "Marketing" | "Other";
  progress: number;
  dueDate: string;
  createdAt?: string;
  updatedAt?: string;
}

export type Theme = "dark" | "light";

export interface StatusOption {
  label: string;
  value: Task["status"];
  color: string;
  bg: string;
  text: string;
}

export interface PriorityOption {
  label: string;
  value: Task["priority"];
  color: string;
  bg: string;
  text: string;
}

export interface DashboardStats {
  total: number;
  todo: number;
  inProgress: number;
  completed: number;
  highPriority: number;
  mediumPriority: number;
  lowPriority: number;
  completionRate: number;
  completedToday: number;
  overdue: number;
  dueToday: number;
  weeklyProductivity: number;
}

export interface TaskActivity {
  id: string;
  taskId?: string;
  taskTitle: string;
  action: "created" | "updated" | "deleted" | "status_changed" | "priority_changed";
  details?: string;
  timestamp: string;
}
