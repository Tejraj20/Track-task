import { motion } from "motion/react";
import { Search, Sparkles, FolderOpen, RefreshCw, Plus } from "lucide-react";

interface EmptyStateProps {
  isDark: boolean;
  hasFilters: boolean;
  onClearFilters?: () => void;
  onCreateTask?: (status?: any) => void;
}

// PREMIUM SVG ILLUSTRATION: NO TASKS YET
function NoTasksIllustration({ isDark }: { isDark: boolean }) {
  return (
    <div className="relative flex items-center justify-center w-64 h-56 mx-auto mb-6 select-none">
      {/* Dynamic background glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/15 via-purple-500/15 to-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: "8s" }} />

      <svg
        width="220"
        height="180"
        viewBox="0 0 220 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        {/* Floating Background Stars & Sparkles */}
        <motion.g
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.9, 0.5],
            y: [0, -4, 0],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M40 35 L42 39 L46 40 L42 41 L40 45 L38 41 L34 40 L38 39 Z" fill="#A5B4FC" />
          <path d="M190 55 L191.5 58 L194.5 59 L191.5 60 L190 63 L188.5 60 L185.5 59 L188.5 58 Z" fill="#F472B6" />
        </motion.g>

        <motion.g
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.4, 0.8, 0.4],
            y: [0, 4, 0],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <path d="M180 130 L181.5 133 L184.5 134 L181.5 135 L180 138 L178.5 135 L175.5 134 L178.5 133 Z" fill="#818CF8" />
          <path d="M30 110 L31 113 L34 114 L31 115 L30 118 L29 115 L26 114 L29 113 Z" fill="#C084FC" />
        </motion.g>

        {/* Outer Circular Tech rings */}
        <circle
          cx="110"
          cy="95"
          r="72"
          stroke={isDark ? "rgba(255,255,255,0.05)" : "rgba(99, 102, 241, 0.06)"}
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
        <motion.circle
          cx="110"
          cy="95"
          r="62"
          stroke={isDark ? "rgba(255,255,255,0.08)" : "rgba(99, 102, 241, 0.1)"}
          strokeWidth="1"
          strokeDasharray="12 8"
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />

        {/* Decorative Grid Grid */}
        <path
          d="M80 95 H140 M110 65 V125"
          stroke={isDark ? "rgba(255,255,255,0.04)" : "rgba(99, 102, 241, 0.05)"}
          strokeWidth="1"
        />

        {/* The Base Board (Clipboard Mockup) */}
        <motion.g
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Main Board drop shadow */}
          <rect
            x="64"
            y="44"
            width="92"
            height="106"
            rx="16"
            fill={isDark ? "rgba(15, 23, 42, 0.6)" : "rgba(255,255,255,0.9)"}
            stroke={isDark ? "rgba(255,255,255,0.1)" : "rgba(99,102,241,0.15)"}
            strokeWidth="1.5"
          />
          {/* Inner blank paper lining */}
          <rect
            x="72"
            y="52"
            width="76"
            height="90"
            rx="10"
            fill={isDark ? "rgba(30, 41, 59, 0.45)" : "rgba(248, 250, 252, 0.8)"}
          />

          {/* Top Clipboard Metallic Clamp */}
          <rect x="94" y="36" width="32" height="12" rx="4" fill="#6366F1" />
          <rect x="100" y="40" width="20" height="4" rx="2" fill="#E0E7FF" opacity="0.8" />
        </motion.g>

        {/* Floating Checkbox Card 1 (Left Side) */}
        <motion.g
          animate={{
            y: [0, -6, 0],
          }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="36"
            y="65"
            width="52"
            height="32"
            rx="8"
            fill={isDark ? "rgba(15,23,42,0.85)" : "#FFFFFF"}
            stroke={isDark ? "rgba(99, 102, 241, 0.2)" : "rgba(99,102,241,0.12)"}
            strokeWidth="1"
            className="shadow-lg"
          />
          {/* Small check icon */}
          <circle cx="50" cy="81" r="5" fill="#10B981" />
          <path d="M48 81 L49.5 82.5 L52 79.5" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
          {/* Card text lines */}
          <rect x="60" y="77" width="20" height="3" rx="1.5" fill={isDark ? "#475569" : "#CBD5E1"} />
          <rect x="60" y="83" width="12" height="2" rx="1" fill={isDark ? "#334155" : "#E2E8F0"} />
        </motion.g>

        {/* Floating Main Task Card 2 (Right Side) */}
        <motion.g
          animate={{
            y: [0, 6, 0],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <rect
            x="132"
            y="88"
            width="56"
            height="36"
            rx="8"
            fill={isDark ? "rgba(15,23,42,0.85)" : "#FFFFFF"}
            stroke={isDark ? "rgba(168, 85, 247, 0.2)" : "rgba(168,85,247,0.12)"}
            strokeWidth="1"
            className="shadow-lg"
          />
          {/* Priority indicator / Star */}
          <circle cx="146" cy="106" r="5" fill="#818CF8" />
          {/* Card lines */}
          <rect x="156" y="101" width="22" height="3" rx="1.5" fill={isDark ? "#475569" : "#CBD5E1"} />
          <rect x="156" y="107" width="14" height="2" rx="1" fill={isDark ? "#334155" : "#E2E8F0"} />
        </motion.g>

        {/* Central Card on Clipboard */}
        <motion.g
          animate={{
            scale: [1, 1.02, 1],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Task Title line */}
          <rect x="84" y="68" width="44" height="4" rx="2" fill="#6366F1" />
          {/* Sub lines */}
          <rect x="84" y="80" width="52" height="3" rx="1.5" fill={isDark ? "#475569" : "#94A3B8"} />
          <rect x="84" y="88" width="40" height="3" rx="1.5" fill={isDark ? "#334155" : "#CBD5E1"} />
          <rect x="84" y="96" width="48" height="3" rx="1.5" fill={isDark ? "#334155" : "#CBD5E1"} />

          {/* Simulated progress indicator */}
          <rect x="84" y="112" width="52" height="5" rx="2.5" fill={isDark ? "#1E293B" : "#F1F5F9"} />
          <rect x="84" y="112" width="24" height="5" rx="2.5" fill="#818CF8" />
        </motion.g>

        {/* Small floating Check Bubble with nice spring bounce */}
        <motion.circle
          cx="110"
          cy="146"
          r="14"
          fill="#6366F1"
          className="shadow-md"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <path
          d="M104.5 146 L108 149.5 L116 141.5"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

// PREMIUM SVG ILLUSTRATION: NO MATCHING FILTERS
function NoMatchingFiltersIllustration({ isDark }: { isDark: boolean }) {
  return (
    <div className="relative flex items-center justify-center w-64 h-56 mx-auto mb-6 select-none">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-transparent rounded-full blur-3xl animate-pulse" />

      <svg
        width="220"
        height="180"
        viewBox="0 0 220 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        {/* Background Target Radar Rings */}
        <circle cx="105" cy="85" r="60" stroke={isDark ? "rgba(255,255,255,0.03)" : "rgba(99,102,241,0.05)"} strokeWidth="1" />
        <circle cx="105" cy="85" r="45" stroke={isDark ? "rgba(255,255,255,0.05)" : "rgba(99,102,241,0.08)"} strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="105" cy="85" r="25" stroke={isDark ? "rgba(255,255,255,0.08)" : "rgba(99,102,241,0.12)"} strokeWidth="1" />

        {/* Radar Crosshairs */}
        <line x1="105" y1="20" x2="105" y2="150" stroke={isDark ? "rgba(255,255,255,0.03)" : "rgba(99,102,241,0.04)"} strokeWidth="1" />
        <line x1="40" y1="85" x2="170" y2="85" stroke={isDark ? "rgba(255,255,255,0.03)" : "rgba(99,102,241,0.04)"} strokeWidth="1" />

        {/* Floating particles escaping search */}
        <motion.circle
          cx="80"
          cy="50"
          r="3"
          fill="#F59E0B"
          animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.circle
          cx="140"
          cy="110"
          r="2.5"
          fill="#3B82F6"
          animate={{ scale: [1.3, 0.8, 1.3], opacity: [0.8, 0.3, 0.8] }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
        />
        <motion.circle
          cx="60"
          cy="115"
          r="4"
          fill="#EC4899"
          animate={{ y: [0, -4, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
        />

        {/* Floating documents being analyzed */}
        <motion.g
          animate={{
            y: [0, -4, 0],
            rotate: [-1, 2, -1],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Main search card */}
          <rect
            x="75"
            y="55"
            width="60"
            height="55"
            rx="12"
            fill={isDark ? "rgba(30, 41, 59, 0.7)" : "#FFFFFF"}
            stroke={isDark ? "rgba(255,255,255,0.08)" : "rgba(99,102,241,0.1)"}
            strokeWidth="1.5"
            className="shadow-xl"
          />
          {/* Bar lines inside the search document */}
          <rect x="87" y="69" width="36" height="3" rx="1.5" fill={isDark ? "#475569" : "#E2E8F0"} />
          <rect x="87" y="77" width="28" height="3" rx="1.5" fill={isDark ? "#334155" : "#CBD5E1"} />
          <rect x="87" y="85" width="32" height="3" rx="1.5" fill={isDark ? "#334155" : "#E2E8F0"} />
          {/* Red warning bar */}
          <rect x="87" y="93" width="16" height="3" rx="1.5" fill="#EF4444" opacity="0.8" />
        </motion.g>

        {/* Scanning Magnifying Glass */}
        <motion.g
          animate={{
            x: [-12, 16, -12],
            y: [-10, 8, -10],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Glass Handle */}
          <path
            d="M136 116 L164 144"
            stroke="#6366F1"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M141 121 L160 140"
            stroke="#818CF8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Glass Rim */}
          <circle
            cx="115"
            cy="95"
            r="28"
            fill={isDark ? "rgba(99, 102, 241, 0.1)" : "rgba(243, 244, 246, 0.3)"}
            stroke="#6366F1"
            strokeWidth="5"
          />
          {/* Lens reflection glare */}
          <path
            d="M102 78 A22 22 0 0 1 128 82"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.6"
          />
        </motion.g>

        {/* Funky warning exclamation point symbol on top */}
        <motion.g
          animate={{
            scale: [1, 1.15, 1],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <circle cx="155" cy="55" r="13" fill="#F59E0B" />
          <path d="M155 48 V55" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="155" cy="61" r="1.5" fill="#FFFFFF" />
        </motion.g>
      </svg>
    </div>
  );
}

export function EmptyState({
  isDark,
  hasFilters,
  onClearFilters,
  onCreateTask,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`flex flex-col items-center justify-center py-16 px-6 text-center rounded-[32px] border transition-all duration-300 relative overflow-hidden ${
        isDark 
          ? "bg-slate-900/30 border-white/[0.04] text-slate-100 shadow-2xl" 
          : "bg-white/60 border-slate-200/80 text-slate-800 shadow-lg"
      }`}
    >
      {/* Decorative backdrop mesh elements */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl" />

      {/* SVG Vector Graphic Illustration Selector */}
      {hasFilters ? (
        <NoMatchingFiltersIllustration isDark={isDark} />
      ) : (
        <NoTasksIllustration isDark={isDark} />
      )}

      {/* Header and Details */}
      <h3 className={`text-2xl font-black tracking-tight mb-2.5 ${isDark ? "text-slate-100" : "text-slate-900"}`}>
        {hasFilters ? "No Tasks Match Your Filters" : "No Tasks Registered Yet"}
      </h3>
      
      <p className={`text-sm max-w-md mx-auto mb-7 leading-relaxed font-medium ${
        isDark ? "text-slate-400" : "text-slate-500"
      }`}>
        {hasFilters
          ? "We searched every backlog partition but couldn't find a match. Try modifying your filter scopes or clear them to review all sprint entries."
          : "Kick off your development lifecycle by creating your very first sprint log. Stay aligned on your deliverables like high-performance SaaS teams."}
      </p>

      {/* Action CTA Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {hasFilters ? (
          <button
            onClick={onClearFilters}
            className={`px-5 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 cursor-pointer transition-all border tracking-wider uppercase ${
              isDark
                ? "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10 hover:text-white"
                : "bg-white border-slate-250 text-slate-600 hover:bg-slate-50 hover:text-slate-800"
            }`}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Reset Active Filters</span>
          </button>
        ) : (
          onCreateTask && (
            <button
              onClick={() => onCreateTask("Todo")}
              className="group px-7 py-3.5 rounded-2xl text-sm font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/40 hover:scale-[1.03] active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Create your first task</span>
            </button>
          )
        )}
      </div>

    </motion.div>
  );
}
