import React from "react";
import { ArrowUpDown } from "lucide-react";
import { Task, Theme } from "../../types";
import { TaskCard } from "../../components/task/TaskCard";
import { LoadingSkeleton } from "../../components/common/LoadingSkeleton";
import { EmptyState } from "../../components/common/EmptyState";

interface TasksListPageProps {
  tasks: Task[];
  isLoading: boolean;
  hasFiltersActive: boolean;
  statusFilter: string;
  setStatusFilter: (v: string) => void;
  priorityFilter: string;
  setPriorityFilter: (v: string) => void;
  sortBy: string;
  setSortBy: (v: string) => void;
  toggleSortOrder: () => void;
  handleClearFilters: () => void;
  openCreateModal: (defaultStatus?: Task["status"]) => void;
  openEditModal: (task: Task) => void;
  openViewModal: (task: Task) => void;
  openDeleteModal: (task: Task) => void;
  handleStatusChange: (id: string, status: Task["status"]) => void;
  theme: Theme;
}

export const TasksListPage: React.FC<TasksListPageProps> = ({
  tasks,
  isLoading,
  hasFiltersActive,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  sortBy,
  setSortBy,
  toggleSortOrder,
  handleClearFilters,
  openCreateModal,
  openEditModal,
  openViewModal,
  openDeleteModal,
  handleStatusChange,
  theme,
}) => {
  return (
    <div className="space-y-6" id="tasks-list-page-container">
      {/* Header and Filter bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-500/[0.06]" id="tasks-list-header-row">
        <div id="tasks-list-title-block">
          <h2 className="text-lg font-display font-bold">All Tasks</h2>
          <p className="text-xs text-slate-400">Spacious comprehensive backlog items</p>
        </div>

        {/* Filters Controls */}
        <div className="flex flex-wrap items-center gap-2" id="tasks-list-filters">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={`px-3 py-1.5 rounded-lg border outline-none text-xs font-semibold tracking-wide cursor-pointer ${
              theme === "dark" ? "border-white/5 bg-slate-900 text-slate-300" : "border-slate-200 bg-slate-50 text-slate-700"
            }`}
            id="status-filter-dropdown"
          >
            <option value="">📁 Status: All</option>
            <option value="Todo">⭕ Todo</option>
            <option value="In Progress">⚡ In Progress</option>
            <option value="Completed">✅ Completed</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className={`px-3 py-1.5 rounded-lg border outline-none text-xs font-semibold tracking-wide cursor-pointer ${
              theme === "dark" ? "border-white/5 bg-slate-900 text-slate-300" : "border-slate-200 bg-slate-50 text-slate-700"
            }`}
            id="priority-filter-dropdown"
          >
            <option value="">🔥 Priority: All</option>
            <option value="Low">🟢 Low</option>
            <option value="Medium">🟡 Medium</option>
            <option value="High">🔴 High</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={`px-3 py-1.5 rounded-lg border outline-none text-xs font-semibold tracking-wide cursor-pointer ${
              theme === "dark" ? "border-white/5 bg-slate-900 text-slate-300" : "border-slate-200 bg-slate-50 text-slate-700"
            }`}
            id="sort-criteria-dropdown"
          >
            <option value="createdAt">🗓️ Sort: Created</option>
            <option value="dueDate">🎯 Sort: Due Date</option>
            <option value="priority">🔥 Sort: Priority</option>
            <option value="title">✏️ Sort: Alphabetical</option>
          </select>

          <button
            onClick={toggleSortOrder}
            className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
              theme === "dark" ? "border-white/5 text-slate-400 hover:text-white" : "border-slate-200 text-slate-600 hover:text-slate-800"
            }`}
            id="toggle-sort-order-btn"
          >
            <ArrowUpDown className="h-4.5 w-4.5" />
          </button>
        </div>
      </div>

      {isLoading ? (
        <LoadingSkeleton isDark={theme === "dark"} count={6} />
      ) : tasks.length === 0 ? (
        <EmptyState
          isDark={theme === "dark"}
          hasFilters={hasFiltersActive}
          onClearFilters={handleClearFilters}
          onCreateTask={() => openCreateModal()}
        />
      ) : (
        <div className="flex flex-col animate-fadeIn" id="all-tasks-list">
          {tasks.map(task => (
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
  );
};
