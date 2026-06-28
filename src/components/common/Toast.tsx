import React, { createContext, useContext, useState, useCallback } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from "lucide-react";

export type ToastType = "success" | "error" | "warning" | "info";

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  onUndo?: () => void;
}

interface ToastContextType {
  toast: (message: string, type?: ToastType, onUndo?: () => void) => void;
  success: (message: string, onUndo?: () => void) => void;
  error: (message: string) => void;
  warning: (message: string) => void;
  info: (message: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((message: string, type: ToastType = "info", onUndo?: () => void) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type, onUndo }]);
    
    // Automatically dismiss after 6 seconds for undo, else 4 seconds
    setTimeout(() => {
      removeToast(id);
    }, onUndo ? 6000 : 4000);
  }, [removeToast]);

  const success = useCallback((msg: string, onUndo?: () => void) => addToast(msg, "success", onUndo), [addToast]);
  const error = useCallback((msg: string) => addToast(msg, "error"), [addToast]);
  const warning = useCallback((msg: string) => addToast(msg, "warning"), [addToast]);
  const info = useCallback((msg: string) => addToast(msg, "info"), [addToast]);

  return (
    <ToastContext.Provider value={{ toast: addToast, success, error, warning, info }}>
      {children}
      
      {/* Toast Notification Container */}
      <div className="fixed top-6 right-6 z-[9999] flex flex-col gap-3 w-full max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => {
            let icon = <Info className="h-5 w-5 text-indigo-400" />;
            let borderClass = "border-indigo-500/20";
            let bgClass = "bg-slate-900/90";
            
            if (t.type === "success") {
              icon = <CheckCircle2 className="h-5 w-5 text-emerald-400" />;
              borderClass = "border-emerald-500/20";
              bgClass = "bg-slate-900/90 shadow-emerald-950/20";
            } else if (t.type === "error") {
              icon = <XCircle className="h-5 w-5 text-rose-400" />;
              borderClass = "border-rose-500/20";
              bgClass = "bg-slate-900/90 shadow-rose-950/20";
            } else if (t.type === "warning") {
              icon = <AlertTriangle className="h-5 w-5 text-amber-400" />;
              borderClass = "border-amber-500/20";
              bgClass = "bg-slate-900/90 shadow-amber-950/20";
            }

            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: -20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.15 } }}
                className={`flex items-start gap-3 p-4 rounded-xl border ${borderClass} ${bgClass} backdrop-blur-xl shadow-xl pointer-events-auto overflow-hidden relative`}
              >
                {/* Glowing status bar */}
                <div className={`absolute top-0 bottom-0 left-0 w-[4px] ${
                  t.type === "success" ? "bg-emerald-500" :
                  t.type === "error" ? "bg-rose-500" :
                  t.type === "warning" ? "bg-amber-500" : "bg-indigo-500"
                }`} />

                <div className="flex-shrink-0 ml-1">{icon}</div>
                <div className="flex-grow text-sm font-medium text-slate-200 pr-4">
                  {t.message}
                </div>
                {t.onUndo && (
                  <button
                    onClick={() => {
                      if (t.onUndo) t.onUndo();
                      removeToast(t.id);
                    }}
                    className="flex-shrink-0 text-emerald-400 hover:text-emerald-300 font-extrabold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-md bg-emerald-500/10 hover:bg-emerald-500/20 mr-2 transition-all cursor-pointer shadow-sm shadow-emerald-500/5 hover:scale-[1.05]"
                  >
                    Undo
                  </button>
                )}
                <button
                  onClick={() => removeToast(t.id)}
                  className="flex-shrink-0 text-slate-400 hover:text-slate-200 transition-colors p-0.5 rounded-md hover:bg-white/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
