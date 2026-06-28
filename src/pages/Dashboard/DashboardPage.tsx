import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Activity } from "lucide-react";
import { Task, DashboardStats, TaskActivity, Theme } from "../../types";
import { TaskCard } from "../../components/task/TaskCard";

interface DashboardPageProps {
  tasks: Task[];
  stats: DashboardStats;
  activities: TaskActivity[];
  theme: Theme;
  openCreateModal: (defaultStatus?: Task["status"]) => void;
  openEditModal: (task: Task) => void;
  openViewModal: (task: Task) => void;
  openDeleteModal: (task: Task) => void;
  handleStatusChange: (id: string, status: Task["status"]) => void;
  getGreeting: () => string;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  tasks,
  stats,
  activities,
  theme,
  openCreateModal,
  openEditModal,
  openViewModal,
  openDeleteModal,
  handleStatusChange,
  getGreeting,
}) => {
  const todayStr = new Date().toISOString().split("T")[0];

  const focusTasks = React.useMemo(() => {
    return tasks.filter(t => t.status !== "Completed" && t.priority === "High" && t.dueDate === todayStr);
  }, [tasks, todayStr]);

  const todayTasks = React.useMemo(() => {
    return tasks.filter(t => t.status !== "Completed" && t.dueDate === todayStr && t.priority !== "High");
  }, [tasks, todayStr]);

  const comingUpTasks = React.useMemo(() => {
    return tasks.filter(t => t.status !== "Completed" && t.dueDate > todayStr);
  }, [tasks, todayStr]);

  const recentlyCompleted = React.useMemo(() => {
    return tasks.filter(t => t.status === "Completed").slice(0, 5);
  }, [tasks]);

  return (
    <div className="space-y-10" id="dashboard-page-container">
      {/* Header / Hero */}
      <div className="space-y-1" id="dashboard-hero">
        <h1 className={`text-2xl md:text-3xl font-display font-extrabold tracking-tight ${
          theme === "dark" ? "text-white" : "text-slate-900"
        }`} id="dashboard-greeting-title">
          {getGreeting()}, Tejraj <span className="inline-block animate-[bounce_2.5s_infinite]">👋</span>
        </h1>
        <p className={`text-sm font-medium ${
          theme === "dark" ? "text-slate-400" : "text-slate-550"
        }`} id="dashboard-subtitle">
          Let's make today productive.
        </p>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="dashboard-grid">
        
        {/* Left 8-cols: Focused Tasks */}
        <div className="lg:col-span-8 space-y-8" id="dashboard-left-col">
          
          {/* 1. Today's Focus */}
          <div id="today-focus-section">
            <div className="flex items-center gap-2 mb-3 border-b border-slate-500/[0.06] pb-1.5" id="focus-header">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Needs Attention</h2>
            </div>

            {focusTasks.length === 0 ? (
              <div className="p-4 rounded-xl border border-dashed border-slate-500/[0.08] text-xs text-slate-400" id="no-focus-tasks">
                No critical tasks flagged for today. Keep maintaining the momentum!
              </div>
            ) : (
              <div className="flex flex-col" id="focus-tasks-list">
                {focusTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    isDark={theme === "dark"}
                    layout="row"
                    onView={openViewModal}
                    onEdit={openEditModal}
                    onDelete={openDeleteModal}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            )}
          </div>

          {/* 2. Today's Tasks */}
          <div id="today-tasks-section">
            <div className="flex items-center gap-2 mb-3 border-b border-slate-500/[0.06] pb-1.5" id="today-tasks-header">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Today's Tasks</h2>
            </div>

            {todayTasks.length === 0 ? (
              <div className="p-4 rounded-xl border border-dashed border-slate-500/[0.08] text-xs text-slate-400" id="no-today-tasks">
                All done for today! Click "New Task" or check coming up files.
              </div>
            ) : (
              <div className="flex flex-col" id="today-tasks-list">
                {todayTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    isDark={theme === "dark"}
                    layout="row"
                    onView={openViewModal}
                    onEdit={openEditModal}
                    onDelete={openDeleteModal}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            )}
          </div>

          {/* 3. Coming Up */}
          <div id="coming-up-section">
            <div className="flex items-center gap-2 mb-3 border-b border-slate-500/[0.06] pb-1.5" id="coming-up-header">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Coming Up</h2>
            </div>

            {comingUpTasks.length === 0 ? (
              <div className="p-4 rounded-xl border border-dashed border-slate-500/[0.08] text-xs text-slate-400" id="no-coming-up-tasks">
                No future tasks scheduled.
              </div>
            ) : (
              <div className="flex flex-col" id="coming-up-tasks-list">
                {comingUpTasks.slice(0, 5).map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    isDark={theme === "dark"}
                    layout="row"
                    onView={openViewModal}
                    onEdit={openEditModal}
                    onDelete={openDeleteModal}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            )}
          </div>

          {/* 4. Completed Recently */}
          <div id="completed-recently-section">
            <div className="flex items-center gap-2 mb-3 border-b border-slate-500/[0.06] pb-1.5" id="recently-completed-header">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Completed Recently</h2>
            </div>

            {recentlyCompleted.length === 0 ? (
              <div className="p-4 rounded-xl border border-dashed border-slate-500/[0.08] text-xs text-slate-400" id="no-recently-completed">
                No recently completed tasks found. Keep checking off files to build the streak.
              </div>
            ) : (
              <div className="flex flex-col" id="recently-completed-list">
                {recentlyCompleted.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    isDark={theme === "dark"}
                    layout="row"
                    onView={openViewModal}
                    onEdit={openEditModal}
                    onDelete={openDeleteModal}
                    onStatusChange={handleStatusChange}
                  />
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Right 4-cols: Timeline Feed */}
        <div className="lg:col-span-4 space-y-6" id="dashboard-right-col">
          <div id="timeline-panel">
            <div className="flex items-center gap-2 mb-3 border-b border-slate-500/[0.06] pb-1.5" id="timeline-header">
              <Activity className="h-3.5 w-3.5 text-slate-400" />
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Timeline</h2>
            </div>

            <div className="space-y-3.5 max-h-[500px] overflow-y-auto pr-1" id="timeline-items">
              {activities.length === 0 ? (
                <div className="p-4 rounded-xl border border-dashed border-slate-500/[0.08] text-xs text-slate-400 text-center" id="no-activities">
                  Timeline is empty.
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {activities.slice(0, 8).map((act) => (
                    <motion.div
                      key={act.id}
                      initial={{ opacity: 0, x: 5 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`p-3 rounded-xl border text-[11px] space-y-1 ${
                        theme === "dark" ? "bg-white/[0.01] border-white/5" : "bg-slate-50 border-slate-100"
                      }`}
                      id={`timeline-act-${act.id}`}
                    >
                      <div className="flex items-center justify-between" id={`timeline-act-head-${act.id}`}>
                        <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.2 rounded ${
                          act.action === "created"
                            ? "bg-purple-500/10 text-purple-400"
                            : act.action === "updated"
                            ? "bg-sky-500/10 text-sky-400"
                            : act.action === "status_changed"
                            ? "bg-indigo-500/10 text-indigo-400"
                            : "bg-rose-500/10 text-rose-400"
                        }`} id={`timeline-act-badge-${act.id}`}>
                          {act.action.replace("_", " ")}
                        </span>
                        <span className="text-[9px] font-mono text-slate-500" id={`timeline-act-time-${act.id}`}>
                          {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className={`font-semibold leading-snug ${theme === "dark" ? "text-slate-200" : "text-slate-800"}`} id={`timeline-act-title-${act.id}`}>
                        {act.taskTitle}
                      </p>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Small productivity summary at the bottom */}
      <div className={`mt-8 py-3.5 px-5 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
        theme === "dark" ? "bg-white/[0.01] border-white/5" : "bg-slate-50 border-slate-150"
      }`} id="dashboard-stats-banner">
        <div className="flex items-center gap-2.5 text-xs font-medium text-slate-400" id="progress-indicator">
          <span>Today's Progress</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          <span className="font-semibold text-slate-300 font-mono" id="progress-percentage">{stats.completionRate.toFixed(0)}% Completed</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 font-mono uppercase tracking-wider" id="progress-counts">
          <span>{stats.completed} done</span>
          <span>•</span>
          <span>{stats.todo + stats.inProgress} remaining</span>
        </div>
      </div>

    </div>
  );
};
