import React from "react";
import { Task, Theme } from "../../types";
import { CalendarView } from "../../components/task/CalendarView";

interface TasksCalendarPageProps {
  tasks: Task[];
  theme: Theme;
  openViewModal: (task: Task) => void;
  handleCalendarAddTask: (dateStr: string) => void;
}

export const TasksCalendarPage: React.FC<TasksCalendarPageProps> = ({
  tasks,
  theme,
  openViewModal,
  handleCalendarAddTask,
}) => {
  return (
    <div className="space-y-6" id="tasks-calendar-page-container">
      <div id="calendar-wrapper" className="animate-fadeIn">
        <CalendarView
          tasks={tasks}
          isDark={theme === "dark"}
          onViewTask={openViewModal}
          onAddTask={handleCalendarAddTask}
        />
      </div>
    </div>
  );
};
