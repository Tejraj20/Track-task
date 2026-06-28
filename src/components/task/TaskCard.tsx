import React, { useState } from "react";
import { Task } from "../../types";
import { motion, AnimatePresence } from "motion/react";
import { 
  Calendar, 
  CheckCircle2, 
  Circle, 
  PlayCircle,
  Sparkles,
  Bug,
  User,
  Briefcase,
  Palette,
  Megaphone,
  Tag,
  MoreVertical,
  Edit3,
  Trash2,
  Eye,
  ArrowRight
} from "lucide-react";

export interface TaskCardProps {
  task: Task;
  isDark: boolean;
  layout?: "card" | "row";
  onView: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onStatusChange: (id: string, nextStatus: Task["status"]) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ 
  task, 
  isDark, 
  layout = "card",
  onView, 
  onEdit, 
  onDelete, 
  onStatusChange 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const isOverdue = () => {
    if (task.status === "Completed") return false;
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const due = new Date(task.dueDate);
      return due < today;
    } catch {
      return false;
    }
  };

  const getDueCountdown = () => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const due = new Date(task.dueDate);
      due.setHours(0, 0, 0, 0);
      
      const diffTime = due.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (task.status === "Completed") return null;
      
      if (diffDays === 0) return "Today";
      if (diffDays === 1) return "Tomorrow";
      if (diffDays === -1) return "Yesterday";
      if (diffDays < -1) return `${Math.abs(diffDays)}d ago`;
      if (diffDays > 1) return `${diffDays}d left`;
      return null;
    } catch {
      return null;
    }
  };

  const getStatusBadge = (status: Task["status"]) => {
    switch (status) {
      case "Completed":
        return {
          bg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/15",
          icon: <CheckCircle2 className="h-4 w-4 text-emerald-500" />,
          label: "Completed"
        };
      case "In Progress":
        return {
          bg: "bg-indigo-500/10 text-indigo-400 border-indigo-500/15",
          icon: <PlayCircle className="h-4 w-4 text-indigo-400" />,
          label: "In Progress"
        };
      default:
        return {
          bg: isDark ? "bg-slate-500/10 text-slate-400 border-white/[0.04]" : "bg-slate-500/5 text-slate-500 border-slate-200/50",
          icon: <Circle className="h-4 w-4 text-slate-400" />,
          label: "Todo"
        };
    }
  };

  const getPriorityBadge = (priority: Task["priority"]) => {
    switch (priority) {
      case "High":
        return {
          class: "bg-rose-500/10 text-rose-500 border-rose-500/10 font-medium",
          label: "High"
        };
      case "Medium":
        return {
          class: "bg-amber-500/10 text-amber-500 border-amber-500/10 font-medium",
          label: "Medium"
        };
      default:
        return {
          class: isDark ? "bg-slate-500/10 text-slate-400 border-white/[0.04]" : "bg-slate-100 text-slate-600 border-slate-200",
          label: "Low"
        };
    }
  };

  const getCategoryBadge = (category: Task["category"]) => {
    switch (category) {
      case "Feature":
        return {
          bg: isDark ? "bg-indigo-500/10 text-indigo-300 border-indigo-500/10" : "bg-indigo-50 text-indigo-600 border-indigo-100",
          icon: <Sparkles className="h-3 w-3 mr-1" />,
          label: "Feature"
        };
      case "Bug":
        return {
          bg: isDark ? "bg-rose-500/10 text-rose-300 border-rose-500/10" : "bg-rose-50 text-rose-600 border-rose-100",
          icon: <Bug className="h-3 w-3 mr-1" />,
          label: "Bug"
        };
      case "Personal":
        return {
          bg: isDark ? "bg-amber-500/10 text-amber-300 border-amber-500/10" : "bg-amber-50 text-amber-600 border-amber-100",
          icon: <User className="h-3 w-3 mr-1" />,
          label: "Personal"
        };
      case "Work":
        return {
          bg: isDark ? "bg-sky-500/10 text-sky-300 border-sky-500/10" : "bg-sky-50 text-sky-600 border-sky-100",
          icon: <Briefcase className="h-3 w-3 mr-1" />,
          label: "Work"
        };
      case "Design":
        return {
          bg: isDark ? "bg-teal-500/10 text-teal-300 border-teal-500/10" : "bg-teal-50 text-teal-600 border-teal-100",
          icon: <Palette className="h-3 w-3 mr-1" />,
          label: "Design"
        };
      case "Marketing":
        return {
          bg: isDark ? "bg-pink-500/10 text-pink-300 border-pink-500/10" : "bg-pink-50 text-pink-600 border-pink-100",
          icon: <Megaphone className="h-3 w-3 mr-1" />,
          label: "Marketing"
        };
      default:
        return {
          bg: isDark ? "bg-slate-500/10 text-slate-400 border-white/[0.04]" : "bg-slate-50 text-slate-600 border-slate-200",
          icon: <Tag className="h-3 w-3 mr-1" />,
          label: category || "Other"
        };
    }
  };

  const getAvatar = (category: Task["category"]) => {
    switch (category) {
      case "Work":
        return { text: "TR", bg: "from-indigo-500 to-purple-600", name: "Tejraj (Owner)" };
      case "Feature":
        return { text: "AM", bg: "from-pink-500 to-rose-500", name: "Alex Miller" };
      case "Design":
        return { text: "JD", bg: "from-emerald-400 to-teal-600", name: "Jane Doe" };
      case "Bug":
        return { text: "SK", bg: "from-orange-500 to-red-500", name: "Sarah King" };
      default:
        return { text: "BM", bg: "from-cyan-400 to-blue-600", name: "Bob Mason" };
    }
  };

  const statusInfo = getStatusBadge(task.status);
  const priorityInfo = getPriorityBadge(task.priority);
  const categoryInfo = getCategoryBadge(task.category);
  const countdownText = getDueCountdown();
  const avatarInfo = getAvatar(task.category);

  const handleQuickStatusToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    let next: Task["status"] = "Todo";
    if (task.status === "Todo") next = "In Progress";
    else if (task.status === "In Progress") next = "Completed";
    onStatusChange(task.id, next);
  };

  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMenuOpen(!isMenuOpen);
  };

  const renderContextMenu = () => (
    <div className="relative">
      <button
        onClick={handleMenuClick}
        className={`p-1 rounded-lg transition-all duration-150 cursor-pointer ${
          isMenuOpen
            ? "bg-indigo-500/10 text-indigo-400"
            : isDark 
              ? "text-slate-400 hover:text-white hover:bg-white/5" 
              : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
        }`}
      >
        <MoreVertical className="h-4 w-4" />
      </button>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <div 
              className="fixed inset-0 z-30" 
              onClick={(e) => {
                e.stopPropagation();
                setIsMenuOpen(false);
              }} 
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -5 }}
              transition={{ duration: 0.12 }}
              className={`absolute right-0 mt-1 w-44 rounded-xl border shadow-xl z-40 overflow-hidden ${
                isDark 
                  ? "bg-slate-900 border-white/5 text-slate-200 shadow-black/40" 
                  : "bg-white border-slate-200 text-slate-700 shadow-slate-200/40"
              }`}
            >
              <div className="p-1.5 space-y-0.5">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMenuOpen(false);
                    onView(task);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 cursor-pointer transition-all ${
                    isDark ? "hover:bg-white/5 text-slate-300" : "hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <Eye className="h-3.5 w-3.5 text-slate-400" />
                  <span>View Details</span>
                </button>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMenuOpen(false);
                    onEdit(task);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 cursor-pointer transition-all ${
                    isDark ? "hover:bg-white/5 text-slate-300" : "hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <Edit3 className="h-3.5 w-3.5 text-slate-400" />
                  <span>Edit Task</span>
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMenuOpen(false);
                    onDelete(task);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 text-rose-500 cursor-pointer transition-all ${
                    isDark ? "hover:bg-rose-500/10" : "hover:bg-rose-50"
                  }`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete Task</span>
                </button>

                <div className={`h-[1px] my-1 ${isDark ? "bg-white/5" : "bg-slate-100"}`} />
                
                <div className="px-2.5 py-0.5 text-[9px] font-bold text-slate-500 uppercase tracking-wider">
                  Status
                </div>

                {task.status !== "Todo" && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsMenuOpen(false);
                      onStatusChange(task.id, "Todo");
                    }}
                    className={`w-full text-left px-2.5 py-1.2 rounded-lg text-xs font-medium flex items-center justify-between cursor-pointer transition-all ${
                      isDark ? "hover:bg-white/5 text-slate-300" : "hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Circle className="h-3 w-3 text-slate-400" />
                      <span>Todo</span>
                    </span>
                    <ArrowRight className="h-3 w-3 text-slate-400" />
                  </button>
                )}

                {task.status !== "In Progress" && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsMenuOpen(false);
                      onStatusChange(task.id, "In Progress");
                    }}
                    className={`w-full text-left px-2.5 py-1.2 rounded-lg text-xs font-medium flex items-center justify-between cursor-pointer transition-all ${
                      isDark ? "hover:bg-white/5 text-slate-300" : "hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <PlayCircle className="h-3 w-3 text-indigo-500" />
                      <span>In Progress</span>
                    </span>
                    <ArrowRight className="h-3 w-3 text-slate-400" />
                  </button>
                )}

                {task.status !== "Completed" && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsMenuOpen(false);
                      onStatusChange(task.id, "Completed");
                    }}
                    className={`w-full text-left px-2.5 py-1.2 rounded-lg text-xs font-medium flex items-center justify-between cursor-pointer transition-all ${
                      isDark ? "hover:bg-white/5 text-slate-300" : "hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                      <span>Completed</span>
                    </span>
                    <ArrowRight className="h-3 w-3 text-slate-400" />
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );

  if (layout === "row") {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -5 }}
        whileHover={{ y: -1, backgroundColor: isDark ? "rgba(255,255,255,0.015)" : "rgba(0,0,0,0.01)" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`group flex items-center justify-between py-3.5 px-4 border-b transition-all duration-200 ${
          isDark ? "border-white/[0.04] text-slate-100" : "border-slate-100 text-slate-800"
        }`}
      >
        <div className="flex items-center gap-3.5 flex-1 min-w-0 pr-4">
          <button
            onClick={handleQuickStatusToggle}
            className={`flex-shrink-0 p-0.5 rounded-lg border transition-all cursor-pointer ${
              task.status === "Completed"
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500 scale-105"
                : isDark 
                  ? "border-white/10 hover:border-indigo-500 text-slate-600 hover:text-indigo-400" 
                  : "border-slate-200 hover:border-indigo-500 text-slate-400 hover:text-indigo-600"
            }`}
            title={task.status === "Completed" ? "Mark incomplete" : "Mark completed"}
          >
            {task.status === "Completed" ? (
              <motion.div
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                <CheckCircle2 className="h-4.5 w-4.5" />
              </motion.div>
            ) : (
              <Circle className="h-4.5 w-4.5" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2">
              <h3 
                onClick={() => onView(task)}
                className={`text-[14px] font-semibold tracking-tight leading-none cursor-pointer transition-colors hover:text-indigo-500 ${
                  task.status === "Completed" 
                    ? "line-through text-slate-500 opacity-60" 
                    : isDark ? "text-slate-100" : "text-slate-800"
                }`}
              >
                {task.title}
              </h3>
            </div>
            
            {task.description && (
              <p className={`text-[12px] truncate max-w-xl mt-1 font-normal ${
                task.status === "Completed"
                  ? "opacity-50 text-slate-500"
                  : isDark ? "text-slate-400" : "text-slate-500"
              }`}>
                {task.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4 flex-shrink-0">
          <span className={`hidden md:inline-flex items-center px-2 py-0.5 rounded-lg border text-[10px] font-bold tracking-tight uppercase ${categoryInfo.bg}`}>
            {categoryInfo.icon}
            {categoryInfo.label}
          </span>

          <span className={`px-2 py-0.5 rounded-lg border text-[10px] font-semibold tracking-tight uppercase ${priorityInfo.class}`}>
            {priorityInfo.label}
          </span>

          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 min-w-[70px] justify-end">
            <Calendar className="h-3.5 w-3.5 text-slate-500" />
            <span className={`${isOverdue() ? "text-rose-500 font-bold" : ""}`}>
              {formatDate(task.dueDate)}
            </span>
          </div>

          <div className="hidden sm:block" title={avatarInfo.name}>
            <div className={`h-6 w-6 rounded-full bg-gradient-to-br ${avatarInfo.bg} border border-slate-900 flex items-center justify-center text-[8px] font-black text-white shadow-sm`}>
              {avatarInfo.text}
            </div>
          </div>

          {renderContextMenu()}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", task.id);
        e.dataTransfer.effectAllowed = "move";
      }}
      className={`group relative flex flex-col justify-between p-4.5 rounded-xl border transition-all duration-200 cursor-grab active:cursor-grabbing ${
        task.status === "Completed"
          ? isDark 
            ? "bg-slate-900/40 border-emerald-500/10 text-slate-400" 
            : "bg-emerald-50/10 border-emerald-500/10 text-slate-500"
          : isDark 
            ? "bg-[#121826] border-white/[0.04]" 
            : "bg-white border-slate-200/70"
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 max-w-[85%]">
            <span className={`inline-flex items-center px-2 py-0.5 rounded-lg border text-[10px] font-bold tracking-tight uppercase ${categoryInfo.bg}`}>
              {categoryInfo.icon}
              {categoryInfo.label}
            </span>
            <span className={`px-2 py-0.5 rounded-lg border text-[10px] font-semibold tracking-tight uppercase ${priorityInfo.class}`}>
              {priorityInfo.label}
            </span>
          </div>

          {renderContextMenu()}
        </div>

        <div className="flex items-start gap-2.5">
          <button
            onClick={handleQuickStatusToggle}
            className={`mt-0.5 flex-shrink-0 p-0.5 rounded-lg border transition-all cursor-pointer ${
              task.status === "Completed"
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
                : isDark 
                  ? "border-white/10 hover:border-indigo-500 text-slate-500" 
                  : "border-slate-200 hover:border-indigo-500 text-slate-450"
            }`}
          >
            {task.status === "Completed" ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            ) : (
              <Circle className="h-4 w-4" />
            )}
          </button>

          <div className="space-y-1 flex-grow">
            <h3 
              onClick={() => onView(task)}
              className={`text-[13.5px] font-semibold tracking-tight leading-snug cursor-pointer transition-colors hover:text-indigo-400 ${
                task.status === "Completed" 
                  ? "line-through text-slate-500 opacity-60" 
                  : isDark ? "text-slate-100" : "text-slate-800"
              }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className={`text-[12px] line-clamp-2 leading-normal ${
                task.status === "Completed"
                  ? "opacity-50"
                  : isDark ? "text-slate-400" : "text-slate-500"
              }`}>
                {task.description}
              </p>
            )}
          </div>
        </div>

        <div className="pt-2.5 space-y-1">
          <div className="flex items-center justify-between text-[10px] font-semibold text-slate-400">
            <span>Progress</span>
            <span>{task.status === "Completed" ? "100%" : `${task.progress ?? 0}%`}</span>
          </div>
          <div className={`w-full h-1 rounded-full overflow-hidden ${isDark ? "bg-slate-950/55" : "bg-slate-100"}`}>
            <div
              className={`h-full rounded-full bg-indigo-500 transition-all duration-300`}
              style={{ width: `${task.status === "Completed" ? 100 : (task.progress ?? 0)}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-3.5 pt-2.5 border-t border-slate-500/[0.06] flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-1.5 font-medium">
          <Calendar className={`h-3.5 w-3.5 ${isOverdue() ? "text-rose-500 animate-pulse" : "text-slate-500"}`} />
          <span className={`${isOverdue() ? "text-rose-500 font-bold" : ""}`}>
            {formatDate(task.dueDate)}
          </span>
          {countdownText && (
            <span className={`ml-1 text-[9px] font-bold px-1 rounded ${
              isOverdue() ? "bg-rose-500/10 text-rose-500" : isDark ? "bg-white/5 text-slate-400" : "bg-slate-100 text-slate-600"
            }`}>
              {countdownText}
            </span>
          )}
        </div>

        <div title={avatarInfo.name}>
          <div className={`h-5.5 w-5.5 rounded-full bg-gradient-to-br ${avatarInfo.bg} border border-slate-900 flex items-center justify-center text-[8px] font-black text-white shadow-sm`}>
            {avatarInfo.text}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
