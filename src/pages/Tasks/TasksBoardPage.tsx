import React from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Task, Theme } from "../../types";
import { TaskCard } from "../../components/task/TaskCard";
import { ColumnEmptyState } from "../../components/common/ColumnEmptyState";

interface TasksBoardPageProps {
  tasks: Task[];
  draggedOverColumn: Task["status"] | null;
  setDraggedOverColumn: (column: Task["status"] | null) => void;
  handleStatusChange: (id: string, status: Task["status"]) => void;
  openCreateModal: (defaultStatus?: Task["status"]) => void;
  openEditModal: (task: Task) => void;
  openViewModal: (task: Task) => void;
  openDeleteModal: (task: Task) => void;
  theme: Theme;
}

export const TasksBoardPage: React.FC<TasksBoardPageProps> = ({
  tasks,
  draggedOverColumn,
  setDraggedOverColumn,
  handleStatusChange,
  openCreateModal,
  openEditModal,
  openViewModal,
  openDeleteModal,
  theme,
}) => {
  const renderColumn = (status: Task["status"], dotColor: string, label: string) => {
    const columnTasks = tasks.filter((t) => t.status === status);

    return (
      <div
        key={status}
        onDragOver={(e) => {
          e.preventDefault();
          if (draggedOverColumn !== status) setDraggedOverColumn(status);
        }}
        onDragLeave={() => setDraggedOverColumn(null)}
        onDrop={(e) => {
          setDraggedOverColumn(null);
          const taskId = e.dataTransfer.getData("text/plain");
          if (taskId) handleStatusChange(taskId, status);
        }}
        className={`rounded-2xl p-5 border flex flex-col gap-4 min-h-[580px] max-h-[750px] transition-all duration-200 ${
          draggedOverColumn === status
            ? theme === "dark" ? "bg-indigo-500/[0.02] border-indigo-500/30 shadow-inner" : "bg-indigo-50/50 border-indigo-500/30"
            : theme === "dark" ? "bg-slate-950/20 border-white/[0.02]" : "bg-slate-50/30 border-slate-100 shadow-xs"
        }`}
        id={`kanban-col-${status.toLowerCase().replace(" ", "-")}`}
      >
        {/* Column Header */}
        <div className="flex items-center justify-between pb-2 border-b border-slate-500/[0.06]" id={`col-head-${status.toLowerCase().replace(" ", "-")}`}>
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${dotColor} ${status === "In Progress" ? "animate-pulse" : ""}`} />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</span>
            <span className="text-[10px] font-bold font-mono text-slate-500">
              {columnTasks.length}
            </span>
          </div>
          <button
            onClick={() => openCreateModal(status)}
            className="p-1 rounded text-slate-400 hover:text-indigo-500 hover:bg-slate-500/10 cursor-pointer transition-all"
            id={`add-btn-${status.toLowerCase().replace(" ", "-")}`}
            title={`Add task to ${label}`}
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Tasks Container */}
        <div className="flex flex-col gap-3 overflow-y-auto pr-1 flex-grow scrollbar-none" id={`tasks-container-${status.toLowerCase().replace(" ", "-")}`}>
          {columnTasks.length === 0 ? (
            <ColumnEmptyState type={status} isDark={theme === "dark"} onAction={() => openCreateModal(status)} />
          ) : (
            <AnimatePresence mode="popLayout">
              {columnTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  isDark={theme === "dark"}
                  layout="card"
                  onView={openViewModal}
                  onEdit={openEditModal}
                  onDelete={openDeleteModal}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6" id="tasks-board-page-container">
      {/* Board Subheader */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-500/[0.06]" id="tasks-board-header">
        <div>
          <h2 className="text-lg font-display font-bold">Board Workspace</h2>
          <p className="text-xs text-slate-400">Organize and manage active deliverables</p>
        </div>
      </div>

      {/* Grid Layout of Kanban columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start" id="kanban-grid">
        {renderColumn("Todo", "bg-slate-400", "Todo")}
        {renderColumn("In Progress", "bg-indigo-500", "In Progress")}
        {renderColumn("Completed", "bg-emerald-500", "Completed")}
      </div>
    </div>
  );
};
