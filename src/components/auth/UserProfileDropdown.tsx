import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../../context/AuthContext";
import { User, Settings, LogOut } from "lucide-react";

export const UserProfileDropdown: React.FC<{
  onOpenSettings: () => void;
  isDark: boolean;
}> = ({ onOpenSettings, isDark }) => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!user) return null;

  const initials = user.displayName
    ? user.displayName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase()
    : user.email
    ? user.email.slice(0, 2).toUpperCase()
    : "U";

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Avatar Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 rounded-full transition-all cursor-pointer"
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {user.photoURL ? (
          <img
            src={user.photoURL}
            alt={user.displayName || "User profile"}
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded-full border border-indigo-500/30 object-cover hover:scale-105 transition-transform"
          />
        ) : (
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center text-xs font-extrabold text-white shadow-md hover:scale-105 transition-transform">
            {initials}
          </div>
        )}
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.15 }}
            className={`absolute right-0 mt-2.5 w-64 rounded-xl shadow-2xl border p-2 z-50 ${
              isDark
                ? "bg-[#111625] border-white/5 text-slate-200"
                : "bg-white border-slate-200 text-slate-800"
            }`}
          >
            {/* User Details info block */}
            <div className="px-3.5 py-3 border-b border-slate-500/[0.06] mb-1.5 flex flex-col gap-1 text-left">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-xs tracking-tight">
                  {user.displayName || "Slate Member"}
                </span>
                <span className="text-[9px] font-bold font-mono px-1 bg-emerald-500/10 text-emerald-400 rounded">
                  PRO
                </span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono select-all truncate">
                {user.email}
              </span>
            </div>

            {/* Menu Items */}
            <div className="space-y-0.5">
              {/* Profile details preview info modal action */}
              <div
                onClick={() => {
                  setIsOpen(false);
                  alert(
                    `Slate Profile Information:\n\nName: ${
                      user.displayName || "Unknown"
                    }\nEmail: ${user.email}\nUID: ${user.uid}\nJoined: ${
                      user.metadata.creationTime || "Recently"
                    }`
                  );
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs font-medium cursor-pointer transition-colors ${
                  isDark
                    ? "hover:bg-white/[0.03] text-slate-300 hover:text-white"
                    : "hover:bg-slate-100 text-slate-600 hover:text-slate-900"
                }`}
              >
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>My Profile</span>
              </div>

              {/* Workspace Settings */}
              <div
                onClick={() => {
                  setIsOpen(false);
                  onOpenSettings();
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs font-medium cursor-pointer transition-colors ${
                  isDark
                    ? "hover:bg-white/[0.03] text-slate-300 hover:text-white"
                    : "hover:bg-slate-100 text-slate-600 hover:text-slate-900"
                }`}
              >
                <Settings className="w-3.5 h-3.5 text-slate-400" />
                <span>Settings</span>
              </div>

              {/* Separator */}
              <div className="h-[1px] my-1 bg-slate-500/[0.06]" />

              {/* Log out */}
              <button
                onClick={async () => {
                  setIsOpen(false);
                  await logout();
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs font-bold text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
