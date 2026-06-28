import { motion, AnimatePresence } from "motion/react";
import { AlertTriangle, Trash2, X, Loader2 } from "lucide-react";

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  isDark: boolean;
  isLoading: boolean;
}

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  isDark,
  isLoading,
}: ConfirmModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            transition={{ type: "spring", duration: 0.35 }}
            className={`w-full max-w-md overflow-hidden border rounded-3xl shadow-2xl relative z-10 ${
              isDark 
                ? "bg-slate-900/95 border-white/10 text-slate-100 shadow-slate-950/80" 
                : "bg-white/95 border-slate-200 text-slate-800 shadow-slate-900/10"
            }`}
          >
            {/* Close Cross */}
            <button
              onClick={onClose}
              disabled={isLoading}
              className={`absolute top-4 right-4 p-1 rounded-lg hover:scale-105 transition-transform ${
                isDark ? "text-slate-400 hover:text-slate-200" : "text-slate-500 hover:text-slate-800"
              } cursor-pointer`}
            >
              <X className="h-4.5 w-4.5" />
            </button>

            {/* Modal Body */}
            <div className="p-6 text-center">
              
              {/* Caution Icon */}
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10 border border-rose-500/25 mb-4">
                <AlertTriangle className="h-6 w-6 text-rose-500" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold tracking-tight mb-2">
                {title}
              </h3>

              {/* Message */}
              <p className={`text-sm leading-relaxed px-2 ${
                isDark ? "text-slate-400" : "text-slate-650"
              }`}>
                {message}
              </p>

              {/* Buttons */}
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                
                {/* Cancel Button */}
                <button
                  onClick={onClose}
                  disabled={isLoading}
                  className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    isDark 
                      ? "bg-white/5 hover:bg-white/10 text-slate-300 hover:text-slate-100" 
                      : "bg-slate-150 hover:bg-slate-200 text-slate-600 hover:text-slate-800"
                  }`}
                >
                  Cancel
                </button>

                {/* Confirm Delete Button */}
                <button
                  onClick={onConfirm}
                  disabled={isLoading}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm font-semibold bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Deleting...</span>
                    </>
                  ) : (
                    <>
                      <Trash2 className="h-4 w-4" />
                      <span>Confirm Delete</span>
                    </>
                  )}
                </button>

              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
