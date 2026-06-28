import React from "react";
import { Task, TaskActivity, Theme } from "../../types";
import { AnalyticsView } from "../../components/dashboard/AnalyticsView";

interface AnalyticsPageProps {
  tasks: Task[];
  activities: TaskActivity[];
  theme: Theme;
}

export const AnalyticsPage: React.FC<AnalyticsPageProps> = ({
  tasks,
  activities,
  theme,
}) => {
  return (
    <div className="space-y-6" id="analytics-page-container">
      <div id="analytics-wrapper" className="animate-fadeIn">
        <AnalyticsView
          tasks={tasks}
          activities={activities}
          isDark={theme === "dark"}
        />
      </div>
    </div>
  );
};
