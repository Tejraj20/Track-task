import { useState, useEffect, useMemo } from "react";
import { useToast } from "./components/common/Toast";
import { Task, Theme } from "./types";
import { TaskModal } from "./components/task/TaskModal";
import { TaskDetailModal } from "./components/task/TaskDetailModal";
import { ConfirmModal } from "./components/common/ConfirmModal";
import { ImportModal } from "./components/task/ImportModal";
import { useTasks } from "./hooks/useTasks";
import { useAuth } from "./context/AuthContext";
import { Login } from "./components/auth/Login";
import { UserProfileDropdown } from "./components/auth/UserProfileDropdown";

// New Page & Modal Imports
import { DashboardPage } from "./pages/Dashboard/DashboardPage";
import { TasksListPage } from "./pages/Tasks/TasksListPage";
import { TasksBoardPage } from "./pages/Tasks/TasksBoardPage";
import { TasksCalendarPage } from "./pages/Tasks/TasksCalendarPage";
import { AnalyticsPage } from "./pages/Analytics/AnalyticsPage";
import { SettingsModal } from "./components/layout/SettingsModal";

import { 
  Plus, 
  Search, 
  Sun, 
  Moon, 
  Settings,
  X,
  FileUp,
  FileDown,
  Activity
} from "lucide-react";

// Slate Minimal Custom SVG Logo
const SlateLogo = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="16" height="16" rx="4.5" transform="rotate(-8 12 12)" fill="url(#slateGradient)" stroke="#4F46E5" strokeWidth="1.5"/>
    <rect x="7.5" y="7.5" width="9" height="9" rx="2" transform="rotate(-8 12 12)" fill="#ffffff" opacity="0.2"/>
    <defs>
      <linearGradient id="slateGradient" x1="4" y1="4" x2="20" y2="20" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6366F1"/>
        <stop stopColor="#4F46E5"/>
      </linearGradient>
    </defs>
  </svg>
);

export default function App() {
  const toast = useToast();
  const { user, loading } = useAuth();
  const hook = useTasks(!!user);

  const {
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
    handleStatusChange,
  } = hook;

  // Local Presentation States
  const [theme, setTheme] = useState<Theme>("dark");
  const [currentTime, setCurrentTime] = useState<string>("");
  const [viewMode, setViewMode] = useState<"home" | "list" | "board" | "calendar" | "analytics">("home");
  const [showSettingsModal, setShowSettingsModal] = useState<boolean>(false);
  const [isImportOpen, setIsImportOpen] = useState<boolean>(false);
  const [draggedOverColumn, setDraggedOverColumn] = useState<Task["status"] | null>(null);

  // Modal Control States
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [isDetailOpen, setIsDetailOpen] = useState<boolean>(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState<boolean>(false);

  // Active Selected Element States
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [taskToView, setTaskToView] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);
  const [initialStatusForNewTask, setInitialStatusForNewTask] = useState<Task["status"]>("Todo");
  const [preSelectedDueDate, setPreSelectedDueDate] = useState<string>("");

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return "Good Morning";
    if (hour >= 12 && hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  // Clock Update effect
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 30000); // 30s is enough for minute resolution
    return () => clearInterval(interval);
  }, []);

  // Handle Theme application
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "light") {
      root.classList.add("light-theme");
      root.classList.remove("dark");
    } else {
      root.classList.remove("light-theme");
      root.classList.add("dark");
    }
  }, [theme]);

  // Keyboard Shortcuts Effect
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        return;
      }

      switch (e.key.toLowerCase()) {
        case "c":
        case "n":
          e.preventDefault();
          openCreateModal();
          break;
        case "d":
          e.preventDefault();
          setTheme((prev) => (prev === "dark" ? "light" : "dark"));
          break;
        case "r":
          e.preventDefault();
          fetchDBStatus();
          fetchTasks(true);
          break;
        case "f":
          e.preventDefault();
          const searchInput = document.getElementById("nav-search") as HTMLInputElement;
          searchInput?.focus();
          break;
        case "s":
          e.preventDefault();
          setShowSettingsModal(prev => !prev);
          break;
        case "escape":
          setIsFormOpen(false);
          setIsDetailOpen(false);
          setIsDeleteOpen(false);
          setShowSettingsModal(false);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [fetchDBStatus, fetchTasks]);

  // Today/Focus filter helper variables
  const hasFiltersActive = useMemo(() => {
    return statusFilter !== "" || priorityFilter !== "" || categoryFilter !== "";
  }, [statusFilter, priorityFilter, categoryFilter]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b1020] flex flex-col items-center justify-center relative overflow-hidden" id="workspace-loading-screen">
        {/* Ambient background glow */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] -z-10" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] -z-10" />
        
        <div className="relative">
          <div className="w-12 h-12 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-ping" />
          </div>
        </div>
        <p className="mt-5 text-[10px] font-bold font-mono tracking-widest text-indigo-400 uppercase animate-pulse">
          Initializing Slate Workspace...
        </p>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  // CRUD handlers calling hook
  const handleCreateOrUpdateTask = async (taskData: Partial<Task>) => {
    try {
      const dataToSubmit = {
        ...taskData,
        dueDate: preSelectedDueDate || taskData.dueDate || new Date().toISOString().split("T")[0]
      };
      await hook.handleCreateOrUpdateTask(taskToEdit, dataToSubmit);
      setIsFormOpen(false);
      setTaskToEdit(null);
      setPreSelectedDueDate("");
    } catch (err) {
      // Handled in hook
    }
  };

  const handleDeleteTask = async () => {
    if (!taskToDelete) return;
    try {
      await hook.handleDeleteTask(taskToDelete.id);
      setIsDeleteOpen(false);
      setTaskToDelete(null);
    } catch (err) {
      // Handled in hook
    }
  };

  const handleExportCSV = () => {
    try {
      const headers = ["Title", "Description", "Priority", "Status", "Category", "Progress", "Due Date"];
      const rows = tasks.map(t => [
        `"${t.title.replace(/"/g, '""')}"`,
        `"${t.description.replace(/"/g, '""')}"`,
        t.priority,
        t.status,
        t.category || "Other",
        t.progress ?? 0,
        t.dueDate
      ]);
      const csvContent = "\ufeff" + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `slate_workspace_export_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success("Tasks exported to CSV successfully!");
    } catch (err) {
      console.error(err);
      toast.error("Failed to export tasks to CSV.");
    }
  };

  const handleBulkImportTasks = async (tasksToImport: Partial<Task>[]) => {
    try {
      for (const taskData of tasksToImport) {
        await hook.handleCreateOrUpdateTask(null, taskData);
      }
      toast.success(`Successfully loaded ${tasksToImport.length} tasks!`);
      fetchTasks();
    } catch (err) {
      console.error(err);
      toast.error("Failed to import some tasks. Check logs.");
    }
  };

  // Trigger modal helpers
  const openCreateModal = (defaultStatus: Task["status"] = "Todo") => {
    setTaskToEdit(null);
    setInitialStatusForNewTask(defaultStatus);
    setPreSelectedDueDate("");
    setIsFormOpen(true);
  };

  const openEditModal = (task: Task) => {
    setTaskToEdit(task);
    setIsFormOpen(true);
  };

  const openViewModal = (task: Task) => {
    setTaskToView(task);
    setIsDetailOpen(true);
  };

  const openDeleteModal = (task: Task) => {
    setTaskToDelete(task);
    setIsDeleteOpen(true);
  };

  // Calendar specific add trigger
  const handleCalendarAddTask = (dateStr: string) => {
    setPreSelectedDueDate(dateStr);
    setTaskToEdit(null);
    setInitialStatusForNewTask("Todo");
    setIsFormOpen(true);
  };

  // Toggle sort direction helper
  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-300 ${
      theme === "dark" ? "bg-[#0b1020] text-slate-100" : "bg-[#fafbfc] text-slate-800"
    }`} id="main-application-shell">
      
      {/* 1. TOP NAVIGATION */}
      <nav className={`sticky top-0 z-40 border-b backdrop-blur-md px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between ${
        theme === "dark" ? "border-white/[0.04] bg-[#0b1020]/85" : "border-slate-200/65 bg-[#fafbfc]/85"
      }`} id="top-navbar">
        <div className="flex items-center gap-6 flex-1 min-w-0" id="nav-brand-container">
          {/* Logo brand */}
          <div className="flex items-center gap-2.5 flex-shrink-0 cursor-pointer" onClick={() => setViewMode("home")} id="brand-logo-trigger">
            <SlateLogo />
            <span className="font-display font-bold text-base tracking-tight bg-gradient-to-r from-indigo-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">
              Slate
            </span>
          </div>

          {/* Search Input */}
          <div className="relative max-w-sm w-full hidden md:block" id="nav-search-container">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <input
              id="nav-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className={`w-full pl-9 pr-4 py-1.5 rounded-lg border outline-none text-xs transition-all duration-200 ${
                theme === "dark"
                  ? "border-white/[0.05] bg-white/[0.02] text-slate-200 focus:border-indigo-500/80 focus:bg-white/[0.04]"
                  : "border-slate-200 bg-slate-100 text-slate-800 focus:border-indigo-500/80 focus:bg-white"
              }`}
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 hover:text-slate-200 cursor-pointer" id="clear-search-btn">
                Esc
              </button>
            )}
          </div>
        </div>

        {/* Top Navigation Right Controls */}
        <div className="flex items-center gap-3.5 flex-shrink-0" id="nav-controls-right">
          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(prev => prev === "dark" ? "light" : "dark")}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              theme === "dark" ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"
            }`}
            title="Toggle theme preset"
            id="theme-toggle-btn"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* New Task Trigger Button */}
          <button
            onClick={() => openCreateModal()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-sm transition-all hover:scale-[1.01] cursor-pointer"
            id="nav-new-task-btn"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Task</span>
          </button>

          {/* Unified Settings Gear */}
          <button
            onClick={() => setShowSettingsModal(true)}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              theme === "dark" ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900"
            }`}
            title="Workspace settings"
            id="nav-settings-btn"
          >
            <Settings className="h-4 w-4" />
          </button>

          {/* Profile Dropdown */}
          <UserProfileDropdown
            onOpenSettings={() => setShowSettingsModal(true)}
            isDark={theme === "dark"}
          />
        </div>
      </nav>

      {/* 2. SUB-NAVIGATION */}
      <div className={`border-b ${theme === "dark" ? "border-white/[0.04] bg-[#0b1020]/20" : "border-slate-200 bg-white/50"}`} id="sub-navigation-bar">
        <div className="max-w-5xl mx-auto px-4 flex items-center gap-6 h-11 text-xs">
          {[
            { id: "home", label: "Focus" },
            { id: "list", label: "List" },
            { id: "board", label: "Board" },
            { id: "calendar", label: "Calendar" },
            { id: "analytics", label: "Analytics" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setViewMode(tab.id as any)}
              className={`relative h-full font-semibold transition-all cursor-pointer ${
                viewMode === tab.id
                  ? theme === "dark" ? "text-white" : "text-slate-900"
                  : "text-slate-400 hover:text-slate-500"
              }`}
              id={`tab-btn-${tab.id}`}
            >
              {tab.label}
              {viewMode === tab.id && (
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500"
                  id="active-tab-indicator"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* CENTRAL APP BODY */}
      <main className="max-w-5xl mx-auto px-4 py-8 relative z-10" id="main-content-area">

        {/* Error State Banner */}
        {errorState && (
          <div className="mb-6 p-4 rounded-xl border border-rose-500/20 bg-rose-500/10 text-rose-400 text-xs font-semibold flex items-center justify-between gap-4" id="network-error-banner">
            <span>🔴 Connection offline. Slate is operating in local sandboxed mode.</span>
            <button 
              onClick={() => { fetchDBStatus(); fetchTasks(); }} 
              className="px-2.5 py-1 rounded bg-rose-500/15 hover:bg-rose-500/25 transition-colors cursor-pointer text-[10px]"
              id="reconnect-db-btn"
            >
              Reconnect
            </button>
          </div>
        )}

        {/* RENDERING SECTIONS BASED ON SELECTED TABS */}

        {/* A. FOCUS (HOME) PAGE */}
        {viewMode === "home" && (
          <DashboardPage
            tasks={tasks}
            stats={stats}
            activities={activities}
            theme={theme}
            openCreateModal={openCreateModal}
            openEditModal={openEditModal}
            openViewModal={openViewModal}
            openDeleteModal={openDeleteModal}
            handleStatusChange={handleStatusChange}
            getGreeting={getGreeting}
          />
        )}

        {/* B. LIST VIEW */}
        {viewMode === "list" && (
          <TasksListPage
            tasks={tasks}
            isLoading={isLoading}
            hasFiltersActive={hasFiltersActive}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
            toggleSortOrder={toggleSortOrder}
            handleClearFilters={handleClearFilters}
            openCreateModal={openCreateModal}
            openEditModal={openEditModal}
            openViewModal={openViewModal}
            openDeleteModal={openDeleteModal}
            handleStatusChange={handleStatusChange}
            theme={theme}
          />
        )}

        {/* C. BOARD VIEW */}
        {viewMode === "board" && (
          <TasksBoardPage
            tasks={tasks}
            draggedOverColumn={draggedOverColumn}
            setDraggedOverColumn={setDraggedOverColumn}
            handleStatusChange={handleStatusChange}
            openCreateModal={openCreateModal}
            openEditModal={openEditModal}
            openViewModal={openViewModal}
            openDeleteModal={openDeleteModal}
            theme={theme}
          />
        )}

        {/* D. CALENDAR VIEW */}
        {viewMode === "calendar" && (
          <TasksCalendarPage
            tasks={tasks}
            theme={theme}
            openViewModal={openViewModal}
            handleCalendarAddTask={handleCalendarAddTask}
          />
        )}

        {/* E. ANALYTICS PAGE */}
        {viewMode === "analytics" && (
          <AnalyticsPage
            tasks={tasks}
            activities={activities}
            theme={theme}
          />
        )}

      </main>

      {/* 4. PREMIUM FOOTER */}
      <footer className={`border-t py-12 mt-20 text-center text-xs font-semibold tracking-wide ${
        theme === "dark" ? "border-white/[0.04] text-slate-500" : "border-slate-200 text-slate-500"
      }`} id="app-footer">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            &copy; 2026 Slate Workspace. Built for high-performance engineering squads.
          </div>
          <div className="flex items-center gap-4" id="footer-links">
            <span className="hover:text-indigo-500 transition-colors cursor-pointer">Security</span>
            <span className="h-3 w-[1px] bg-slate-500/20" />
            <span className="hover:text-indigo-500 transition-colors cursor-pointer">Developer API</span>
            <span className="h-3 w-[1px] bg-slate-500/20" />
            <span className="hover:text-indigo-500 transition-colors cursor-pointer">Support Portal</span>
          </div>
        </div>
      </footer>

      {/* MODALS & DIALOGS */}

      {/* FORM CREATE / UPDATE MODAL */}
      <TaskModal
        isOpen={isFormOpen}
        onClose={() => { setIsFormOpen(false); setTaskToEdit(null); }}
        onSubmit={handleCreateOrUpdateTask}
        task={taskToEdit}
        isDark={theme === "dark"}
        isLoading={isSubmitting}
        defaultStatus={initialStatusForNewTask}
      />

      {/* DETAIL VIEW MODAL */}
      <TaskDetailModal
        isOpen={isDetailOpen}
        onClose={() => { setIsDetailOpen(false); setTaskToView(null); }}
        task={taskToView}
        isDark={theme === "dark"}
      />

      {/* DELETE CONFIRM SAFETY MODAL */}
      <ConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => { setIsDeleteOpen(false); setTaskToDelete(null); }}
        onConfirm={handleDeleteTask}
        title="Confirm Task Deletion"
        message={`Are you sure you want to delete this task? This action cannot be undone. Task Title: "${taskToDelete?.title}"`}
        isDark={theme === "dark"}
        isLoading={isSubmitting}
      />

      {/* CSV IMPORT DIALOG */}
      <ImportModal
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        onImport={handleBulkImportTasks}
        isDark={theme === "dark"}
      />

      {/* WORKSPACE SETTINGS MODAL */}
      <SettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        theme={theme}
        dbStatus={dbStatus}
        activities={activities}
        handleClearActivities={handleClearActivities}
        handleExportCSV={handleExportCSV}
        setIsImportOpen={setIsImportOpen}
      />

    </div>
  );
}
