import { motion } from "motion/react";
import { Plus, Bell, Play, Check, Coffee, Star } from "lucide-react";

interface ColumnEmptyStateProps {
  type: "Todo" | "In Progress" | "Completed" | "Activity";
  isDark: boolean;
  onAction?: () => void;
}

export function ColumnEmptyState({ type, isDark, onAction }: ColumnEmptyStateProps) {
  // 1. TODO COLUMN ILLUSTRATION
  if (type === "Todo") {
    return (
      <div className="flex flex-col items-center justify-center text-center py-10 px-4 flex-grow border border-dashed border-slate-500/10 rounded-2xl relative overflow-hidden bg-slate-500/[0.01]">
        {/* Animated SVG */}
        <div className="relative mb-4 w-28 h-28 flex items-center justify-center">
          <motion.div
            animate={{
              y: [0, -4, 0],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <svg width="84" height="84" viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Back card template */}
              <rect x="18" y="14" width="48" height="56" rx="8" fill={isDark ? "#1E293B" : "#F8FAFC"} stroke={isDark ? "rgba(255,255,255,0.08)" : "rgba(99,102,241,0.12)"} strokeWidth="1.5" />
              {/* Checklist lines */}
              <rect x="26" y="24" width="32" height="3" rx="1.5" fill={isDark ? "#475569" : "#CBD5E1"} />
              <rect x="34" y="34" width="24" height="3" rx="1.5" fill={isDark ? "#334155" : "#E2E8F0"} />
              <rect x="34" y="44" width="20" height="3" rx="1.5" fill={isDark ? "#334155" : "#E2E8F0"} />
              
              {/* Small circles for checkboxes */}
              <circle cx="28" cy="35" r="2.5" fill={isDark ? "#475569" : "#CBD5E1"} />
              <circle cx="28" cy="45" r="2.5" fill={isDark ? "#475569" : "#CBD5E1"} />

              {/* Floating Star */}
              <motion.path
                d="M58 52 L59.5 55 L62.5 55.5 L60 57.5 L61 60.5 L58 59 L55 60.5 L56 57.5 L53.5 55.5 L56.5 55 Z"
                fill="#F59E0B"
                animate={{ scale: [0.9, 1.1, 0.9], rotate: [0, 15, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Glowing Interactive Pulsing Plus circle */}
              <motion.circle
                cx="60"
                cy="22"
                r="7"
                fill="#6366F1"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <path d="M58 22 H62 M60 20 V24" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </motion.div>
        </div>

        <h4 className={`text-xs font-black tracking-tight ${isDark ? "text-slate-200" : "text-slate-800"}`}>
          No Tasks Remaining
        </h4>
        <p className="text-[10px] text-slate-500 max-w-[200px] mt-1.5 leading-relaxed font-medium">
          Drag backlog items here or click "+" to register a task.
        </p>
        
        {onAction && (
          <button
            onClick={onAction}
            className={`mt-4 px-3 py-1.5 rounded-xl text-[10px] font-bold tracking-wider uppercase border flex items-center gap-1 cursor-pointer transition-all ${
              isDark 
                ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/20 hover:text-indigo-300" 
                : "bg-indigo-50 border-indigo-100 text-indigo-600 hover:bg-indigo-100 hover:text-indigo-700"
            }`}
          >
            <Plus className="h-3 w-3" />
            <span>Add Task</span>
          </button>
        )}
      </div>
    );
  }

  // 2. IN PROGRESS COLUMN ILLUSTRATION
  if (type === "In Progress") {
    return (
      <div className="flex flex-col items-center justify-center text-center py-10 px-4 flex-grow border border-dashed border-slate-500/10 rounded-2xl relative overflow-hidden bg-slate-500/[0.01]">
        {/* Animated SVG */}
        <div className="relative mb-4 w-28 h-28 flex items-center justify-center">
          <motion.div
            animate={{
              y: [0, -3, 0],
            }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <svg width="84" height="84" viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Background server or workstation card */}
              <rect x="22" y="24" width="40" height="40" rx="6" fill={isDark ? "#1E293B" : "#F8FAFC"} stroke={isDark ? "rgba(255,255,255,0.08)" : "rgba(99,102,241,0.12)"} strokeWidth="1.5" />
              
              {/* Rotating Gear 1 */}
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "35px 44px" }}
              >
                <circle cx="35" cy="44" r="7" stroke="#6366F1" strokeWidth="2.5" strokeDasharray="3 2" />
                <circle cx="35" cy="44" r="3" fill="#6366F1" />
              </motion.g>

              {/* Rotating Gear 2 */}
              <motion.g
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "49px 44px" }}
              >
                <circle cx="49" cy="44" r="5" stroke="#F59E0B" strokeWidth="2" strokeDasharray="2 1" />
                <circle cx="49" cy="44" r="1.5" fill="#F59E0B" />
              </motion.g>

              {/* Pulsing light bulb / notification signal */}
              <motion.circle
                cx="52"
                cy="32"
                r="3.5"
                fill="#10B981"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />

              {/* Floating particles representing active computation */}
              <motion.path
                d="M26 18 Q34 16 30 10"
                stroke="#818CF8"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
                animate={{ pathLength: [0, 1], opacity: [1, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
              />

              {/* Steam waves representing coffee / heat */}
              <motion.g
                animate={{ y: [2, -4, 2], opacity: [0.2, 0.8, 0.2] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <path d="M60 48 Q62 44 60 40 Q62 36 60 32" stroke="#A5B4FC" strokeWidth="1" fill="none" />
              </motion.g>
            </svg>
          </motion.div>
        </div>

        <h4 className={`text-xs font-black tracking-tight ${isDark ? "text-slate-200" : "text-slate-800"}`}>
          Sprint Workspace is Clear
        </h4>
        <p className="text-[10px] text-slate-500 max-w-[200px] mt-1.5 leading-relaxed font-medium">
          Drag active work cards here or click "+" to initialize development logs.
        </p>

        {onAction && (
          <button
            onClick={onAction}
            className={`mt-4 px-3 py-1.5 rounded-xl text-[10px] font-bold tracking-wider uppercase border flex items-center gap-1 cursor-pointer transition-all ${
              isDark 
                ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/20 hover:text-indigo-300" 
                : "bg-indigo-50 border-indigo-100 text-indigo-600 hover:bg-indigo-100 hover:text-indigo-700"
            }`}
          >
            <Plus className="h-3 w-3" />
            <span>Start a Task</span>
          </button>
        )}
      </div>
    );
  }

  // 3. COMPLETED COLUMN ILLUSTRATION
  if (type === "Completed") {
    return (
      <div className="flex flex-col items-center justify-center text-center py-10 px-4 flex-grow border border-dashed border-slate-500/10 rounded-2xl relative overflow-hidden bg-slate-500/[0.01]">
        {/* Animated SVG */}
        <div className="relative mb-4 w-28 h-28 flex items-center justify-center">
          <motion.div
            animate={{
              scale: [0.97, 1.03, 0.97],
              rotate: [-1, 1, -1]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <svg width="84" height="84" viewBox="0 0 84 84" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Background circular halo */}
              <circle cx="42" cy="42" r="28" fill={isDark ? "rgba(16, 185, 129, 0.05)" : "rgba(16, 185, 129, 0.06)"} />
              
              {/* Rotating rays */}
              <motion.circle
                cx="42"
                cy="42"
                r="24"
                stroke={isDark ? "rgba(16, 185, 129, 0.15)" : "rgba(16, 185, 129, 0.2)"}
                strokeWidth="1.2"
                strokeDasharray="6 4"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />

              {/* The Trophy Graphic */}
              <motion.g
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Trophy base */}
                <path d="M30 54 H54 V56 Q54 58 50 58 H34 Q30 58 30 56 Z" fill="#10B981" />
                {/* Trophy pillar */}
                <rect x="40" y="48" width="4" height="6" fill="#10B981" />
                {/* Trophy bowl */}
                <path d="M32 30 H52 V42 Q52 48 42 48 Q32 48 32 42 Z" fill="#10B981" />
                {/* Trophy handles */}
                <path d="M32 32 H28 V38 H32" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <path d="M52 32 H56 V38 H52" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                
                {/* Star on Trophy */}
                <path d="M42 34 L43 36.5 L45.5 37 L43.5 38.5 L44 41 L42 39.5 L40 41 L40.5 38.5 L38.5 37 L41 36.5 Z" fill="#FFFFFF" />
              </motion.g>

              {/* Sparkles / Confetti */}
              <motion.circle
                cx="24"
                cy="28"
                r="1.5"
                fill="#34D399"
                animate={{ scale: [0.5, 1.2, 0.5], opacity: [0.3, 0.9, 0.3] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
              <motion.circle
                cx="60"
                cy="26"
                r="2"
                fill="#FBBF24"
                animate={{ scale: [1.2, 0.5, 1.2], opacity: [0.9, 0.3, 0.9] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              />
              <motion.circle
                cx="58"
                cy="54"
                r="1.5"
                fill="#60A5FA"
                animate={{ scale: [0.5, 1.3, 0.5] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              />
            </svg>
          </motion.div>
        </div>

        <h4 className={`text-xs font-black tracking-tight ${isDark ? "text-slate-200" : "text-slate-800"}`}>
          No Finished Goals
        </h4>
        <p className="text-[10px] text-slate-500 max-w-[200px] mt-1.5 leading-relaxed font-medium">
          Drag finished tasks here to close out your goals successfully.
        </p>

        {onAction && (
          <button
            onClick={onAction}
            className={`mt-4 px-3 py-1.5 rounded-xl text-[10px] font-bold tracking-wider uppercase border flex items-center gap-1 cursor-pointer transition-all ${
              isDark 
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-300" 
                : "bg-emerald-50 border-emerald-100 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700"
            }`}
          >
            <Check className="h-3 w-3" />
            <span>Complete a Task</span>
          </button>
        )}
      </div>
    );
  }

  // 4. ACTIVITY FEED ILLUSTRATION
  if (type === "Activity") {
    return (
      <div className="flex flex-col items-center justify-center text-center py-12 px-4 rounded-2xl border border-dashed border-slate-500/10 bg-slate-500/[0.01]">
        {/* Animated Bell/Ringing SVG */}
        <div className="relative mb-4 w-20 h-20 flex items-center justify-center">
          <motion.div
            animate={{
              rotate: [-4, 4, -4],
            }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Radar ring behind */}
              <circle cx="24" cy="24" r="18" stroke={isDark ? "rgba(255,255,255,0.03)" : "rgba(99,102,241,0.05)"} strokeWidth="1" />
              
              {/* Outer wave rings */}
              <motion.circle
                cx="24"
                cy="24"
                r="14"
                stroke="#6366F1"
                strokeWidth="1.2"
                animate={{ scale: [0.9, 1.3], opacity: [0.6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              />

              {/* Minimal Bell body */}
              <path d="M18 32 C18 24 21 20 24 20 C27 20 30 24 30 32 Z" fill={isDark ? "#334155" : "#E2E8F0"} stroke={isDark ? "#475569" : "#CBD5E1"} strokeWidth="1.5" />
              <path d="M14 32 H34" stroke={isDark ? "#475569" : "#CBD5E1"} strokeWidth="2.5" strokeLinecap="round" />
              {/* Bell clapper */}
              <circle cx="24" cy="35" r="3.5" fill="#6366F1" />
            </svg>
          </motion.div>
        </div>

        <p className={`text-xs font-bold tracking-tight ${isDark ? "text-slate-400" : "text-slate-600"}`}>
          Activity Log is Clear
        </p>
        <p className="text-[10px] text-slate-500 max-w-[180px] mt-1 leading-relaxed">
          Operational events & sprint status changes will be streamed into this feed.
        </p>
      </div>
    );
  }

  return null;
}
