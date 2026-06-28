import React, { useState } from "react";
import { Task } from "../../types";
import { motion } from "motion/react";
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  Plus
} from "lucide-react";

interface CalendarViewProps {
  tasks: Task[];
  isDark: boolean;
  onViewTask: (task: Task) => void;
  onAddTask: (dateStr: string) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  tasks,
  isDark,
  onViewTask,
  onAddTask
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Month names
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Days of the week
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Helper to get days in month
  const getDaysInMonth = (y: number, m: number) => {
    return new Date(y, m + 1, 0).getDate();
  };

  // Helper to get first day of month index (0-6)
  const getFirstDayOfMonth = (y: number, m: number) => {
    return new Date(y, m, 1).getDay();
  };

  const daysInMonth = getDaysInMonth(year, month);
  const firstDayIndex = getFirstDayOfMonth(year, month);

  // Generate calendar grid array
  const gridCells: { date: Date | null; isCurrentMonth: boolean }[] = [];

  // Previous month padding cells
  const prevMonthDays = getDaysInMonth(year, month - 1);
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    gridCells.push({
      date: new Date(year, month - 1, prevMonthDays - i),
      isCurrentMonth: false
    });
  }

  // Current month cells
  for (let d = 1; d <= daysInMonth; d++) {
    gridCells.push({
      date: new Date(year, month, d),
      isCurrentMonth: true
    });
  }

  // Next month padding cells to complete 6-row grid (42 cells)
  const remainingCells = 42 - gridCells.length;
  for (let i = 1; i <= remainingCells; i++) {
    gridCells.push({
      date: new Date(year, month + 1, i),
      isCurrentMonth: false
    });
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  // Get tasks for a given date (formatted YYYY-MM-DD)
  const getTasksForDate = (date: Date) => {
    const dStr = date.toISOString().split("T")[0];
    return tasks.filter(t => t.dueDate === dStr);
  };

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div className={`rounded-2xl border p-6 transition-all ${
      isDark ? "bg-[#121826] border-white/[0.04]" : "bg-white border-slate-100 shadow-sm"
    }`}>
      {/* Calendar Header Control Row */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-500/[0.06]">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400">
            <CalendarIcon className="h-5 w-5" />
          </div>
          <div>
            <h2 className={`text-lg font-display font-bold tracking-tight ${isDark ? "text-slate-100" : "text-slate-900"}`}>
              {monthNames[month]} {year}
            </h2>
            <p className="text-[11px] font-medium text-slate-500">Workspace Calendar View</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToday}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              isDark 
                ? "bg-white/[0.02] border-white/5 hover:bg-white/[0.06] text-slate-300" 
                : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"
            }`}
          >
            Today
          </button>
          <div className="flex items-center border border-slate-500/[0.06] rounded-lg overflow-hidden">
            <button
              onClick={handlePrevMonth}
              className={`p-1.5 cursor-pointer transition-all ${
                isDark ? "hover:bg-white/5 text-slate-400 hover:text-white" : "hover:bg-slate-100 text-slate-600 hover:text-slate-800"
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className={`w-[1px] h-4 ${isDark ? "bg-white/5" : "bg-slate-200"}`} />
            <button
              onClick={handleNextMonth}
              className={`p-1.5 cursor-pointer transition-all ${
                isDark ? "hover:bg-white/5 text-slate-400 hover:text-white" : "hover:bg-slate-100 text-slate-600 hover:text-slate-800"
              }`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Weekday Labels */}
      <div className="grid grid-cols-7 gap-2 text-center mb-2">
        {dayNames.map((day) => (
          <div key={day} className="text-[10px] font-bold text-slate-500 uppercase tracking-widest py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days Grid */}
      <div className="grid grid-cols-7 gap-2">
        {gridCells.map((cell, index) => {
          if (!cell.date) return <div key={index} />;
          
          const cellTasks = getTasksForDate(cell.date);
          const cellDateStr = cell.date.toISOString().split("T")[0];
          const isToday = cellDateStr === todayStr;

          return (
            <div
              key={index}
              className={`min-h-[100px] rounded-xl p-2 flex flex-col justify-between transition-all border group/cell ${
                !cell.isCurrentMonth
                  ? isDark ? "opacity-30 bg-transparent border-transparent" : "opacity-35 bg-transparent border-transparent"
                  : isDark 
                    ? "bg-slate-950/20 border-white/[0.02] hover:bg-slate-950/45" 
                    : "bg-slate-50/50 border-slate-100 hover:bg-slate-50"
              } ${isToday ? (isDark ? "ring-1 ring-indigo-500/50 border-indigo-500/30" : "ring-1 ring-indigo-500/50 border-indigo-200") : ""}`}
            >
              {/* Day Number Row */}
              <div className="flex items-center justify-between mb-1.5">
                <span className={`text-xs font-bold leading-none ${
                  isToday 
                    ? "h-5 w-5 rounded-full bg-indigo-600 text-white flex items-center justify-center font-extrabold shadow-sm shadow-indigo-600/30" 
                    : cell.isCurrentMonth 
                      ? isDark ? "text-slate-300" : "text-slate-700" 
                      : "text-slate-500"
                }`}>
                  {cell.date.getDate()}
                </span>

                {/* Inline plus button to create a task due on this date */}
                <button
                  onClick={() => onAddTask(cellDateStr)}
                  className={`opacity-0 group-hover/cell:opacity-100 p-1 rounded hover:bg-indigo-500/10 hover:text-indigo-400 text-slate-500 transition-all cursor-pointer`}
                  title={`Add task due on ${cellDateStr}`}
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>

              {/* Tasks List inside cell */}
              <div className="flex-grow space-y-1 overflow-y-auto max-h-[75px] scrollbar-none">
                {cellTasks.slice(0, 3).map((task) => (
                  <div
                    key={task.id}
                    onClick={() => onViewTask(task)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-medium truncate cursor-pointer transition-all border ${
                      task.status === "Completed"
                        ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/10 line-through opacity-60"
                        : task.priority === "High"
                          ? "bg-rose-500/10 text-rose-500 border-rose-500/10"
                          : isDark
                            ? "bg-white/5 text-slate-300 border-white/5 hover:bg-white/10"
                            : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:shadow-xs"
                    }`}
                    title={task.title}
                  >
                    {task.title}
                  </div>
                ))}
                {cellTasks.length > 3 && (
                  <div className="text-[9px] font-bold text-slate-500 pl-1">
                    +{cellTasks.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
