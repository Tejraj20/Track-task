import { Task } from "../../types.js";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  PlayCircle, 
  Circle,
  Hash,
  Database,
  Sparkles,
  Bug,
  User,
  Briefcase,
  Palette,
  Megaphone,
  Tag
} from "lucide-react";

interface TaskDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  task: Task | null;
  isDark: boolean;
}

export function TaskDetailModal({
  isOpen,
  onClose,
  task,
  isDark,
}: TaskDetailModalProps) {
  
  if (!task) return null;

  // Formatting helpers
  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const formatTimestamp = (dateStr?: string) => {
    if (!dateStr) return "N/A";
    try {
      return new Date(dateStr).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  const getStatusBadge = (status: Task["status"]) => {
    switch (status) {
      case "Completed":
        return {
          bg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
          icon: <CheckCircle2 className="h-4 w-4 text-emerald-400" />,
          label: "Completed"
        };
      case "In Progress":
        return {
          bg: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
          icon: <PlayCircle className="h-4 w-4 text-indigo-400 animate-pulse" />,
          label: "In Progress"
        };
      default:
        return {
          bg: isDark ? "bg-slate-400/10 text-slate-300 border-slate-400/15" : "bg-slate-500/10 text-slate-600 border-slate-500/15",
          icon: <Circle className="h-4 w-4 text-slate-400" />,
          label: "Todo"
        };
    }
  };

  const getPriorityBadge = (priority: Task["priority"]) => {
    switch (priority) {
      case "High":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      case "Medium":
        return "bg-amber-500/10 text-amber-300 border-amber-500/20";
      default:
        return isDark ? "bg-slate-500/10 text-slate-400 border-slate-500/20" : "bg-slate-500/10 text-slate-600 border-slate-500/15";
    }
  };

  const getCategoryBadge = (category: Task["category"]) => {
    switch (category) {
      case "Feature":
        return {
          bg: "bg-purple-500/10 text-purple-400 border-purple-500/20",
          icon: <Sparkles className="h-4 w-4 text-purple-400" />,
          label: "Feature"
        };
      case "Bug":
        return {
          bg: "bg-rose-500/10 text-rose-400 border-rose-500/20",
          icon: <Bug className="h-4 w-4 text-rose-400" />,
          label: "Bug"
        };
      case "Personal":
        return {
          bg: "bg-amber-500/10 text-amber-400 border-amber-500/20",
          icon: <User className="h-4 w-4 text-amber-400" />,
          label: "Personal"
        };
      case "Work":
        return {
          bg: "bg-sky-500/10 text-sky-400 border-sky-500/20",
          icon: <Briefcase className="h-4 w-4 text-sky-400" />,
          label: "Work"
        };
      case "Design":
        return {
          bg: "bg-teal-500/10 text-teal-400 border-teal-500/20",
          icon: <Palette className="h-4 w-4 text-teal-400" />,
          label: "Design"
        };
      case "Marketing":
        return {
          bg: "bg-pink-500/10 text-pink-400 border-pink-500/20",
          icon: <Megaphone className="h-4 w-4 text-pink-400" />,
          label: "Marketing"
        };
      default:
        return {
          bg: "bg-slate-500/10 text-slate-400 border-slate-500/20",
          icon: <Tag className="h-4 w-4 text-slate-400" />,
          label: category || "Other"
        };
    }
  };

  const statusInfo = getStatusBadge(task.status);
  const priorityClass = getPriorityBadge(task.priority);
  const categoryInfo = getCategoryBadge(task.category);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.4, bounce: 0.1 }}
            className={`w-full max-w-xl overflow-hidden border rounded-3xl shadow-2xl relative z-10 ${
              isDark 
                ? "bg-slate-900/95 border-white/10 text-slate-100 shadow-slate-950/80" 
                : "bg-white/95 border-slate-200 text-slate-800 shadow-slate-900/10"
            }`}
          >
            {/* Modal Header */}
            <div className={`px-6 py-5 border-b flex items-center justify-between ${
              isDark ? "border-white/5 bg-white/[0.02]" : "border-slate-100 bg-slate-50/50"
            }`}>
              <div className="flex items-center gap-2">
                <Hash className="h-4.5 w-4.5 text-indigo-400" />
                <span className="text-xs font-mono font-medium text-slate-400 uppercase tracking-widest">
                  Task Specs
                </span>
              </div>
              <button
                onClick={onClose}
                className={`p-1.5 rounded-xl hover:scale-105 transition-all ${
                  isDark ? "hover:bg-white/5 text-slate-400 hover:text-slate-200" : "hover:bg-slate-100 text-slate-500 hover:text-slate-800"
                } cursor-pointer`}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              
              {/* Title & Status Bar */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium ${statusInfo.bg}`}>
                    {statusInfo.icon}
                    {statusInfo.label}
                  </span>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium ${categoryInfo.bg}`}>
                    {categoryInfo.icon}
                    {categoryInfo.label}
                  </span>
                  <span className={`px-3 py-1 rounded-full border text-xs font-semibold uppercase tracking-wider ${priorityClass}`}>
                    {task.priority} Priority
                  </span>
                </div>
                
                <h1 className="text-2xl font-bold tracking-tight leading-snug">
                  {task.title}
                </h1>
              </div>

              {/* Progress Bar inside spec view */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <span>Current Progress</span>
                  <span className="font-mono text-indigo-400">{task.progress ?? 0}%</span>
                </div>
                <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? "bg-slate-800" : "bg-slate-100"}`}>
                  <div
                    style={{ width: `${task.progress ?? 0}%` }}
                    className={`h-full rounded-full transition-all duration-500 ${
                      task.status === "Completed"
                        ? "bg-emerald-500"
                        : task.priority === "High"
                        ? "bg-rose-500"
                        : "bg-indigo-500"
                    }`}
                  />
                </div>
              </div>

              {/* Description Block */}
              <div className="space-y-2">
                <h4 className={`text-xs font-semibold uppercase tracking-wider ${
                  isDark ? "text-slate-400" : "text-slate-550"
                }`}>
                  Scope Description
                </h4>
                <div className={`p-4 rounded-2xl border text-sm leading-relaxed whitespace-pre-wrap max-h-48 overflow-y-auto ${
                  isDark 
                    ? "bg-white/[0.02] border-white/5 text-slate-300" 
                    : "bg-slate-550/5 border-slate-150 text-slate-750"
                }`}>
                  {task.description}
                </div>
              </div>

              {/* Details Bento Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Due Date Card */}
                <div className={`p-4 rounded-2xl border flex items-center gap-3.5 ${
                  isDark ? "bg-white/[0.01] border-white/5" : "bg-slate-50/50 border-slate-150"
                }`}>
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/25">
                    <Calendar className="h-5 w-5 text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Target Due Date
                    </div>
                    <div className="text-sm font-semibold mt-0.5">
                      {formatDate(task.dueDate)}
                    </div>
                  </div>
                </div>

                {/* Database/Trace Card */}
                <div className={`p-4 rounded-2xl border flex items-center gap-3.5 ${
                  isDark ? "bg-white/[0.01] border-white/5" : "bg-slate-50/50 border-slate-150"
                }`}>
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                    <Database className="h-5 w-5 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Task Reference
                    </div>
                    <div className="text-sm font-mono text-xs font-semibold mt-1 bg-slate-500/10 px-1.5 py-0.5 rounded">
                      {task.id}
                    </div>
                  </div>
                </div>

              </div>

              {/* Timestamp Log Area */}
              <div className={`p-4 rounded-2xl border flex flex-col sm:flex-row justify-between gap-4 text-xs font-medium ${
                isDark ? "bg-white/[0.02] border-white/5 text-slate-400" : "bg-slate-50 border-slate-150 text-slate-500"
              }`}>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-slate-400" />
                  <span>Created: <strong className={isDark ? "text-slate-300" : "text-slate-700"}>{formatTimestamp(task.createdAt)}</strong></span>
                </div>
                {task.updatedAt && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-slate-400" />
                    <span>Updated: <strong className={isDark ? "text-slate-300" : "text-slate-700"}>{formatTimestamp(task.updatedAt)}</strong></span>
                  </div>
                )}
              </div>

              {/* Close Button Row */}
              <div className="flex items-center justify-end">
                <button
                  onClick={onClose}
                  className={`w-full sm:w-auto px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isDark
                      ? "bg-white/5 hover:bg-white/10 text-slate-300 hover:text-slate-100"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-800"
                  } cursor-pointer`}
                >
                  Close Specification
                </button>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
