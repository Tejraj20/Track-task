import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Settings, X, FileUp, FileDown, Activity } from "lucide-react";
import { Theme, TaskActivity } from "../../types";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: Theme;
  dbStatus: {
    connected: boolean;
    type: string;
    status: string;
  };
  activities: TaskActivity[];
  handleClearActivities: () => void;
  handleExportCSV: () => void;
  setIsImportOpen: (isOpen: boolean) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  theme,
  dbStatus,
  activities,
  handleClearActivities,
  handleExportCSV,
  setIsImportOpen,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="settings-modal-overlay">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            id="settings-backdrop"
          />

          {/* Modal Body */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            transition={{ duration: 0.15 }}
            className={`w-full max-w-xl border rounded-2xl p-6 shadow-2xl relative z-10 ${
              theme === "dark" ? "bg-[#121826] border-white/5 text-slate-200" : "bg-white border-slate-200 text-slate-700"
            }`}
            id="settings-modal-content"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-500/[0.06] mb-5" id="settings-header">
              <div className="flex items-center gap-2">
                <Settings className="h-4.5 w-4.5 text-indigo-400" />
                <h3 className="font-display font-bold text-sm tracking-tight">Workspace Settings</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-slate-500/10 text-slate-400 cursor-pointer"
                id="close-settings-btn"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-6" id="settings-sections">
              {/* 1. Database Connections */}
              <div id="settings-backend-status">
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2.5">Backend Status</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className={`p-3.5 rounded-xl border flex flex-col gap-1.5 ${
                    theme === "dark" ? "bg-white/[0.01] border-white/5" : "bg-slate-50 border-slate-100"
                  }`}>
                    <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">Express Server</span>
                    <div className="flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 rounded-full ${dbStatus.status === "online" ? "bg-emerald-500 animate-pulse" : "bg-rose-500 animate-pulse"}`} />
                      <span className="text-xs font-bold">{dbStatus.status === "online" ? "Systems Operational" : "Backend Disconnected"}</span>
                    </div>
                  </div>

                  <div className={`p-3.5 rounded-xl border flex flex-col gap-1.5 ${
                    theme === "dark" ? "bg-white/[0.01] border-white/5" : "bg-slate-50 border-slate-100"
                  }`}>
                    <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">MongoDB Storage</span>
                    <div className="flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 rounded-full ${dbStatus.connected ? "bg-emerald-500" : "bg-rose-500 animate-pulse"}`} />
                      <span className="text-xs font-bold">{dbStatus.connected ? "Operational" : "Offline Sandbox"}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Workspace Actions */}
              <div id="settings-workspace-actions">
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2.5">Workspace Actions</h4>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => { setIsImportOpen(true); onClose(); }}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                      theme === "dark" ? "border-white/5 bg-white/[0.02] hover:bg-white/[0.06] text-slate-300" : "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
                    }`}
                    id="settings-import-btn"
                  >
                    <FileUp className="h-3.5 w-3.5" />
                    <span>Import JSON</span>
                  </button>

                  <button
                    onClick={handleExportCSV}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                      theme === "dark" ? "border-white/5 bg-white/[0.02] hover:bg-white/[0.06] text-slate-300" : "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
                    }`}
                    id="settings-export-btn"
                  >
                    <FileDown className="h-3.5 w-3.5" />
                    <span>Export CSV</span>
                  </button>

                  {activities.length > 0 && (
                    <button
                      onClick={handleClearActivities}
                      className="px-3 py-1.5 rounded-lg border border-rose-500/10 bg-rose-500/5 hover:bg-rose-500/10 text-rose-500 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                      id="settings-clear-timeline-btn"
                    >
                      <Activity className="h-3.5 w-3.5" />
                      <span>Clear Timeline Feed</span>
                    </button>
                  )}
                </div>
              </div>

              {/* 3. Keyboard Shortcuts */}
              <div id="settings-keyboard-shortcuts">
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2.5">Workspace Shortcuts</h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center justify-between p-2 rounded bg-slate-500/5 border border-slate-500/[0.02]">
                    <span className="text-slate-400">New Task modal</span>
                    <kbd className="px-1.5 py-0.5 rounded bg-slate-500/10 border border-slate-500/15 font-mono text-[10px] font-bold">N</kbd>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-500/5 border border-slate-500/[0.02]">
                    <span className="text-slate-400">Toggle Theme</span>
                    <kbd className="px-1.5 py-0.5 rounded bg-slate-500/10 border border-slate-500/15 font-mono text-[10px] font-bold">D</kbd>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-500/5 border border-slate-500/[0.02]">
                    <span className="text-slate-400">Focus search</span>
                    <kbd className="px-1.5 py-0.5 rounded bg-slate-500/10 border border-slate-500/15 font-mono text-[10px] font-bold">F</kbd>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-slate-500/5 border border-slate-500/[0.02]">
                    <span className="text-slate-400">Sync database</span>
                    <kbd className="px-1.5 py-0.5 rounded bg-slate-500/10 border border-slate-500/15 font-mono text-[10px] font-bold">R</kbd>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
