import { DashboardStats } from "../../types";
import { motion } from "motion/react";
import { 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  CalendarDays, 
  Zap, 
  Percent,
  ArrowUpRight
} from "lucide-react";

interface StatsCardProps {
  stats: DashboardStats;
  isDark: boolean;
}

export function StatsCard({ stats, isDark }: StatsCardProps) {
  
  // Base glassmorphic classes following the luxurious style guide
  const baseCardClass = isDark 
    ? "relative overflow-hidden rounded-[24px] border border-white/[0.06] bg-slate-900/40 p-5 shadow-xl shadow-black/20 backdrop-blur-md transition-all duration-300"
    : "relative overflow-hidden rounded-[24px] border border-slate-200 bg-white/60 p-5 shadow-lg shadow-slate-100 backdrop-blur-md transition-all duration-300";

  // Configuration for each luxury stat card
  const cards = [
    {
      title: "Total Tasks",
      subtitle: "Sprint backlog capacity",
      value: stats.total,
      icon: <Layers className="h-4.5 w-4.5 text-indigo-400" />,
      trend: "+4 added today",
      trendType: "positive",
      progress: stats.total > 0 ? ((stats.completed + stats.inProgress) / stats.total) * 100 : 0,
      progressColor: "from-indigo-500 to-purple-500",
      glowColor: "rgba(99, 102, 241, 0.15)",
    },
    {
      title: "Completed Today",
      subtitle: "Daily target progress",
      value: stats.completedToday,
      icon: <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400" />,
      trend: "+20% vs yesterday",
      trendType: "positive",
      progress: stats.completedToday > 0 ? (stats.completedToday / Math.max(stats.completedToday, 5)) * 100 : 0,
      progressColor: "from-emerald-500 to-teal-400",
      glowColor: "rgba(16, 185, 129, 0.15)",
    },
    {
      title: "Overdue Items",
      subtitle: "Mitigation required",
      value: stats.overdue,
      icon: <AlertTriangle className={`h-4.5 w-4.5 ${stats.overdue > 0 ? "text-rose-400 animate-pulse" : "text-slate-400"}`} />,
      trend: stats.overdue > 0 ? "Critical priority level" : "All clean",
      trendType: stats.overdue > 0 ? "negative" : "neutral",
      progress: stats.total > 0 ? (stats.overdue / stats.total) * 100 : 0,
      progressColor: "from-rose-500 to-orange-400",
      glowColor: "rgba(239, 68, 68, 0.15)",
    },
    {
      title: "Due Today",
      subtitle: "Active milestone cards",
      value: stats.dueToday,
      icon: <CalendarDays className="h-4.5 w-4.5 text-amber-400" />,
      trend: "Action required today",
      trendType: "neutral",
      progress: stats.total > 0 ? (stats.dueToday / stats.total) * 100 : 0,
      progressColor: "from-amber-500 to-yellow-400",
      glowColor: "rgba(245, 158, 11, 0.15)",
    },
    {
      title: "Weekly Productivity",
      subtitle: "Completed last 7 days",
      value: stats.weeklyProductivity,
      icon: <Zap className="h-4.5 w-4.5 text-cyan-400" />,
      trend: "+12% this week",
      trendType: "positive",
      progress: stats.weeklyProductivity > 0 ? (stats.weeklyProductivity / Math.max(stats.weeklyProductivity, 10)) * 100 : 0,
      progressColor: "from-cyan-500 to-blue-500",
      glowColor: "rgba(6, 182, 212, 0.15)",
    },
    {
      title: "Completion Rate",
      subtitle: "Velocity benchmark",
      value: `${Math.round(stats.completionRate)}%`,
      icon: <Percent className="h-4.5 w-4.5 text-fuchsia-400" />,
      trend: "Sprint target: 80%+",
      trendType: "neutral",
      progress: stats.completionRate,
      progressColor: "from-fuchsia-500 to-purple-600",
      glowColor: "rgba(217, 70, 239, 0.15)",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((card, idx) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeOut" }}
          whileHover={{ y: -4, scale: 1.02 }}
          className={`${baseCardClass} group hover:border-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/5`}
        >
          {/* Subtle Ambient Radial Glow on Hover */}
          <div 
            className="absolute -right-8 -top-8 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{ backgroundColor: card.glowColor }}
          />

          <div className="flex flex-col h-full justify-between gap-4">
            {/* Top Row: Icon & Trend */}
            <div className="flex items-center justify-between">
              <div className={`p-2.5 rounded-xl transition-colors ${
                isDark 
                  ? "bg-white/[0.03] border border-white/[0.05] group-hover:bg-indigo-500/10 group-hover:border-indigo-500/20" 
                  : "bg-slate-50 border border-slate-100 group-hover:bg-indigo-500/5 group-hover:border-indigo-500/10"
              }`}>
                {card.icon}
              </div>
              
              <div className="flex items-center gap-1">
                {card.trendType === "positive" && (
                  <ArrowUpRight className="h-3 w-3 text-emerald-400" />
                )}
                <span className={`text-[10px] font-semibold tracking-wide uppercase ${
                  card.trendType === "positive" 
                    ? "text-emerald-400" 
                    : card.trendType === "negative" 
                      ? "text-rose-400 font-bold" 
                      : isDark ? "text-slate-400" : "text-slate-500"
                }`}>
                  {card.trend}
                </span>
              </div>
            </div>

            {/* Middle Row: Large Value & Labels */}
            <div className="space-y-1">
              <h3 className={`text-2xl font-display font-extrabold tracking-tight leading-none ${
                isDark ? "text-white" : "text-slate-900"
              }`}>
                {card.value}
              </h3>
              <p className={`text-[11px] font-bold tracking-wider uppercase ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}>
                {card.title}
              </p>
              <p className={`text-[10px] truncate ${
                isDark ? "text-slate-500" : "text-slate-400"
              }`}>
                {card.subtitle}
              </p>
            </div>

            {/* Bottom Row: Animated Progress Bar */}
            <div className="space-y-1.5 pt-1">
              <div className="h-1.5 w-full rounded-full overflow-hidden bg-slate-500/10 relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, Math.max(4, card.progress))}%` }}
                  transition={{ duration: 1.2, delay: idx * 0.08, ease: "easeOut" }}
                  className={`h-full rounded-full bg-gradient-to-r ${card.progressColor}`}
                />
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
