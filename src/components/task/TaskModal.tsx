import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Task } from "../../types.js";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, AlertCircle, Save, Loader2 } from "lucide-react";

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<Task>) => Promise<void>;
  task?: Task | null; // If passed, we are in edit mode
  isDark: boolean;
  isLoading: boolean;
  defaultStatus?: Task["status"];
}

interface FormInputs {
  title: string;
  description: string;
  priority: Task["priority"];
  status: Task["status"];
  category: Task["category"];
  progress: number;
  dueDate: string;
}

export function TaskModal({
  isOpen,
  onClose,
  onSubmit,
  task,
  isDark,
  isLoading,
  defaultStatus,
}: TaskModalProps) {
  
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormInputs>({
    defaultValues: {
      title: "",
      description: "",
      priority: "Medium",
      status: defaultStatus || "Todo",
      category: "Work",
      progress: 0,
      dueDate: new Date().toISOString().split("T")[0],
    },
  });

  const watchedProgress = watch("progress", 0);

  // Pre-fill fields when task is passed (Edit Mode)
  useEffect(() => {
    if (task) {
      let formattedDate = "";
      try {
        formattedDate = new Date(task.dueDate).toISOString().split("T")[0];
      } catch {
        formattedDate = task.dueDate;
      }

      reset({
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: task.status,
        category: task.category || "Work",
        progress: task.progress ?? 0,
        dueDate: formattedDate,
      });
    } else {
      reset({
        title: "",
        description: "",
        priority: "Medium",
        status: defaultStatus || "Todo",
        category: "Work",
        progress: 0,
        dueDate: new Date().toISOString().split("T")[0],
      });
    }
  }, [task, reset, isOpen, defaultStatus]);

  const onFormSubmit = async (data: FormInputs) => {
    // Standardize progress to number
    const finalData = {
      ...data,
      progress: Number(data.progress),
    };
    await onSubmit(finalData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
          />

          {/* Modal Content Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={Object.keys(errors).length > 0 ? {
              opacity: 1,
              scale: 1,
              y: 0,
              x: [0, -8, 8, -6, 6, -3, 3, 0],
              transition: { duration: 0.45, ease: "easeInOut" }
            } : {
              opacity: 1,
              scale: 1,
              y: 0,
              x: 0
            }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.4, bounce: 0.1 }}
            className={`w-full max-w-lg overflow-hidden border rounded-3xl shadow-2xl relative z-10 ${
              isDark 
                ? "bg-slate-900/95 border-white/10 text-slate-100 shadow-slate-950/80" 
                : "bg-white/95 border-slate-200 text-slate-800 shadow-slate-900/10"
            }`}
          >
            {/* Elegant Header */}
            <div className={`px-6 py-5 border-b flex items-center justify-between ${
              isDark ? "border-white/5 bg-white/[0.02]" : "border-slate-100 bg-slate-50/50"
            }`}>
              <h2 className="text-xl font-semibold tracking-tight">
                {task ? "Edit SaaS Task" : "Create SaaS Task"}
              </h2>
              <motion.button
                type="button"
                onClick={onClose}
                whileHover={{ scale: 1.12, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className={`p-1.5 rounded-xl transition-all ${
                  isDark ? "hover:bg-white/5 text-slate-400 hover:text-slate-200" : "hover:bg-slate-100 text-slate-500 hover:text-slate-800"
                } cursor-pointer`}
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onFormSubmit)} className="p-6 space-y-4">
              {/* Title Field */}
              <div className="space-y-1.5 group">
                <label className={`text-xs font-bold tracking-wider uppercase transition-all duration-300 block group-focus-within:translate-x-1 ${
                  errors.title
                    ? "text-rose-500"
                    : isDark
                      ? "text-slate-400 group-focus-within:text-indigo-400"
                      : "text-slate-500 group-focus-within:text-indigo-600"
                }`}>
                  Task Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Design Landing Page layout"
                  {...register("title", {
                    required: "Title is required",
                    minLength: { value: 3, message: "Title must be at least 3 characters" },
                    maxLength: { value: 100, message: "Title cannot exceed 100 characters" },
                  })}
                  className={`w-full px-4 py-2.5 rounded-xl border outline-none text-sm transition-all duration-300 focus:ring-2 focus:ring-indigo-500/20 ${
                    errors.title
                      ? "border-rose-500 bg-rose-500/5 focus:border-rose-500"
                      : isDark
                        ? "border-white/10 bg-white/[0.03] text-slate-100 focus:border-indigo-500 focus:bg-white/[0.05]"
                        : "border-slate-200 bg-slate-50 text-slate-800 focus:border-indigo-500 focus:bg-white"
                  }`}
                />
                {errors.title && (
                  <div className="flex items-center gap-1 text-xs font-medium text-rose-500">
                    <AlertCircle className="h-3.5 w-3.5 animate-bounce" />
                    <span>{errors.title.message}</span>
                  </div>
                )}
              </div>

              {/* Description Field */}
              <div className="space-y-1.5 group">
                <label className={`text-xs font-bold tracking-wider uppercase transition-all duration-300 block group-focus-within:translate-x-1 ${
                  errors.description
                    ? "text-rose-500"
                    : isDark
                      ? "text-slate-400 group-focus-within:text-indigo-400"
                      : "text-slate-500 group-focus-within:text-indigo-600"
                }`}>
                  Description <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe the objective, scope, and key deliverables..."
                  {...register("description", {
                    required: "Description is required",
                    minLength: { value: 5, message: "Description must be at least 5 characters" },
                    maxLength: { value: 1000, message: "Description cannot exceed 1000 characters" },
                  })}
                  className={`w-full px-4 py-2.5 rounded-xl border outline-none text-sm transition-all duration-300 focus:ring-2 focus:ring-indigo-500/20 resize-none ${
                    errors.description
                      ? "border-rose-500 bg-rose-500/5 focus:border-rose-500"
                      : isDark
                        ? "border-white/10 bg-white/[0.03] text-slate-100 focus:border-indigo-500 focus:bg-white/[0.05]"
                        : "border-slate-200 bg-slate-50 text-slate-800 focus:border-indigo-500 focus:bg-white"
                  }`}
                />
                {errors.description && (
                  <div className="flex items-center gap-1 text-xs font-medium text-rose-500">
                    <AlertCircle className="h-3.5 w-3.5 animate-bounce" />
                    <span>{errors.description.message}</span>
                  </div>
                )}
              </div>

              {/* Dropdowns Row: Priority & Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Priority */}
                <div className="space-y-1.5 group">
                  <label className={`text-xs font-bold tracking-wider uppercase transition-all duration-300 block group-focus-within:translate-x-1 ${
                    isDark ? "text-slate-400 group-focus-within:text-indigo-400" : "text-slate-550 group-focus-within:text-indigo-600"
                  }`}>
                    Priority
                  </label>
                  <select
                    {...register("priority")}
                    className={`w-full px-4 py-2.5 rounded-xl border outline-none text-sm transition-all duration-300 focus:ring-2 focus:ring-indigo-500/20 cursor-pointer ${
                      isDark
                        ? "border-white/10 bg-slate-900 text-slate-100 focus:border-indigo-500"
                        : "border-slate-200 bg-slate-50 text-slate-800 focus:border-indigo-500"
                    }`}
                  >
                    <option value="Low">🟢 Low Priority</option>
                    <option value="Medium">🟡 Medium Priority</option>
                    <option value="High">🔴 High Priority</option>
                  </select>
                </div>

                {/* Status */}
                <div className="space-y-1.5 group">
                  <label className={`text-xs font-bold tracking-wider uppercase transition-all duration-300 block group-focus-within:translate-x-1 ${
                    isDark ? "text-slate-400 group-focus-within:text-indigo-400" : "text-slate-550 group-focus-within:text-indigo-600"
                  }`}>
                    Status
                  </label>
                  <select
                    {...register("status")}
                    className={`w-full px-4 py-2.5 rounded-xl border outline-none text-sm transition-all duration-300 focus:ring-2 focus:ring-indigo-500/20 cursor-pointer ${
                      isDark
                        ? "border-white/10 bg-slate-900 text-slate-100 focus:border-indigo-500"
                        : "border-slate-200 bg-slate-50 text-slate-800 focus:border-indigo-500"
                    }`}
                  >
                    <option value="Todo">⭕ Todo</option>
                    <option value="In Progress">⚡ In Progress</option>
                    <option value="Completed">✅ Completed</option>
                  </select>
                </div>

              </div>

              {/* Dropdowns Row: Category & Progress Slider */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Category */}
                <div className="space-y-1.5 group">
                  <label className={`text-xs font-bold tracking-wider uppercase transition-all duration-300 block group-focus-within:translate-x-1 ${
                    isDark ? "text-slate-400 group-focus-within:text-indigo-400" : "text-slate-500 group-focus-within:text-indigo-600"
                  }`}>
                    Category
                  </label>
                  <select
                    {...register("category")}
                    className={`w-full px-4 py-2.5 rounded-xl border outline-none text-sm transition-all duration-300 focus:ring-2 focus:ring-indigo-500/20 cursor-pointer ${
                      isDark
                        ? "border-white/10 bg-slate-900 text-slate-100 focus:border-indigo-500"
                        : "border-slate-200 bg-slate-50 text-slate-800 focus:border-indigo-500"
                    }`}
                  >
                    <option value="Work">Work</option>
                    <option value="Personal">Personal</option>
                    <option value="Feature">Feature</option>
                    <option value="Bug">Bug</option>
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Progress Slider */}
                <div className="space-y-1.5 group">
                  <div className="flex items-center justify-between">
                    <label className={`text-xs font-bold tracking-wider uppercase transition-all duration-300 block group-focus-within:translate-x-1 ${
                      isDark ? "text-slate-400 group-focus-within:text-indigo-400" : "text-slate-500 group-focus-within:text-indigo-600"
                    }`}>
                      Progress
                    </label>
                    <span className="text-xs font-mono font-semibold bg-indigo-500/10 text-indigo-400 px-1.5 py-0.5 rounded transition-transform group-hover:scale-105">
                      {watchedProgress}%
                    </span>
                  </div>
                  <div className="pt-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="5"
                      {...register("progress")}
                      className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Due Date Field */}
              <div className="space-y-1.5 group">
                <label className={`text-xs font-bold tracking-wider uppercase transition-all duration-300 block group-focus-within:translate-x-1 ${
                  errors.dueDate
                    ? "text-rose-500"
                    : isDark
                      ? "text-slate-400 group-focus-within:text-indigo-400"
                      : "text-slate-500 group-focus-within:text-indigo-600"
                }`}>
                  Due Date <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="date"
                    {...register("dueDate", { required: "Due date is required" })}
                    className={`w-full pl-11 pr-4 py-2.5 rounded-xl border outline-none text-sm transition-all duration-300 focus:ring-2 focus:ring-indigo-500/20 cursor-pointer ${
                      errors.dueDate
                        ? "border-rose-500 bg-rose-500/5 focus:border-rose-500"
                        : isDark
                          ? "border-white/10 bg-white/[0.03] text-slate-100 focus:border-indigo-500 focus:bg-white/[0.05]"
                          : "border-slate-200 bg-slate-50 text-slate-800 focus:border-indigo-500 focus:bg-white"
                    }`}
                  />
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none transition-transform group-focus-within:scale-110" />
                </div>
                {errors.dueDate && (
                  <div className="flex items-center gap-1 text-xs font-medium text-rose-500">
                    <AlertCircle className="h-3.5 w-3.5 animate-bounce" />
                    <span>{errors.dueDate.message}</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className={`pt-4 border-t flex items-center justify-end gap-3 ${
                isDark ? "border-white/5" : "border-slate-100"
              }`}>
                <motion.button
                  type="button"
                  onClick={onClose}
                  disabled={isLoading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isDark
                      ? "bg-white/5 hover:bg-white/10 text-slate-300 hover:text-slate-100"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-800"
                  } disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer`}
                >
                  Cancel
                </motion.button>
                <motion.button
                  type="submit"
                  disabled={isLoading}
                  whileHover={{ scale: 1.02, boxShadow: isDark ? "0 0 15px rgba(99, 102, 241, 0.45)" : "0 0 12px rgba(99, 102, 241, 0.3)" }}
                  whileTap={{ scale: 0.98 }}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      <span>{task ? "Save Changes" : "Create Task"}</span>
                    </>
                  )}
                </motion.button>
              </div>

            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
