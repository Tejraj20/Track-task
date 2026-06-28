import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Upload, FileText, CheckCircle, AlertCircle, Download, Database } from "lucide-react";
import { Task } from "../../types";

interface ImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (tasksToImport: Partial<Task>[]) => Promise<void>;
  isDark: boolean;
}

export function ImportModal({ isOpen, onClose, onImport, isDark }: ImportModalProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [parsedTasks, setParsedTasks] = useState<Partial<Task>[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const parseCSV = (text: string) => {
    try {
      const lines = text.split("\n");
      if (lines.length < 2) {
        throw new Error("CSV file must have a header row and at least one data row.");
      }

      // Basic comma split with simple quote handling
      const parseRow = (row: string) => {
        const result = [];
        let current = "";
        let inQuotes = false;
        
        for (let i = 0; i < row.length; i++) {
          const char = row[i];
          if (char === '"') {
            inQuotes = !inQuotes;
          } else if (char === "," && !inQuotes) {
            result.push(current.trim());
            current = "";
          } else {
            current += char;
          }
        }
        result.push(current.trim());
        return result.map(s => s.replace(/^"|"$/g, "").replace(/""/g, '"'));
      };

      const headers = parseRow(lines[0]);
      const titleIndex = headers.findIndex(h => h.toLowerCase() === "title");
      if (titleIndex === -1) {
        throw new Error("Missing required column header 'Title'.");
      }

      const descIndex = headers.findIndex(h => ["description", "desc"].includes(h.toLowerCase()));
      const priorityIndex = headers.findIndex(h => h.toLowerCase() === "priority");
      const statusIndex = headers.findIndex(h => h.toLowerCase() === "status");
      const categoryIndex = headers.findIndex(h => h.toLowerCase() === "category");
      const progressIndex = headers.findIndex(h => h.toLowerCase() === "progress");
      const dueIndex = headers.findIndex(h => ["duedate", "due date", "due"].includes(h.toLowerCase()));

      const tasks: Partial<Task>[] = [];
      const todayStr = new Date().toISOString().split("T")[0];

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        const cells = parseRow(line);
        if (cells.length === 0 || !cells[titleIndex]) continue;

        // Map values with strict validation
        const title = cells[titleIndex];
        const description = descIndex !== -1 ? cells[descIndex] : "";
        
        let priority: Task["priority"] = "Medium";
        if (priorityIndex !== -1 && cells[priorityIndex]) {
          const val = cells[priorityIndex].charAt(0).toUpperCase() + cells[priorityIndex].slice(1).toLowerCase();
          if (["Low", "Medium", "High"].includes(val)) {
            priority = val as Task["priority"];
          }
        }

        let status: Task["status"] = "Todo";
        if (statusIndex !== -1 && cells[statusIndex]) {
          const raw = cells[statusIndex].toLowerCase();
          if (raw.includes("progress")) status = "In Progress";
          else if (raw.includes("done") || raw.includes("complet")) status = "Completed";
          else status = "Todo";
        }

        let category: Task["category"] = "Work";
        if (categoryIndex !== -1 && cells[categoryIndex]) {
          const val = cells[categoryIndex].charAt(0).toUpperCase() + cells[categoryIndex].slice(1).toLowerCase();
          if (["Feature", "Bug", "Personal", "Work", "Design", "Marketing", "Other"].includes(val)) {
            category = val as Task["category"];
          }
        }

        let progress = 0;
        if (progressIndex !== -1 && cells[progressIndex]) {
          const parsedNum = parseInt(cells[progressIndex], 10);
          if (!isNaN(parsedNum)) {
            progress = Math.min(100, Math.max(0, parsedNum));
          }
        }

        let dueDate = todayStr;
        if (dueIndex !== -1 && cells[dueIndex]) {
          const parsedDate = new Date(cells[dueIndex]);
          if (!isNaN(parsedDate.getTime())) {
            dueDate = parsedDate.toISOString().split("T")[0];
          }
        }

        tasks.push({
          title,
          description,
          priority,
          status,
          category,
          progress,
          dueDate,
        });
      }

      if (tasks.length === 0) {
        throw new Error("No rows could be parsed correctly from the CSV file.");
      }

      setParsedTasks(tasks);
      setErrorMsg(null);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Unable to parse CSV correctly. Check column headers.");
      setParsedTasks([]);
    }
  };

  const handleFile = (selectedFile: File) => {
    if (!selectedFile.name.endsWith(".csv")) {
      setErrorMsg("Please select a valid .csv file.");
      setFile(null);
      setParsedTasks([]);
      return;
    }

    setFile(selectedFile);
    setErrorMsg(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if (text) parseCSV(text);
    };
    reader.readAsText(selectedFile);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleCommitImport = async () => {
    if (parsedTasks.length === 0) return;
    setIsProcessing(true);
    try {
      await onImport(parsedTasks);
      onClose();
      // reset state
      setFile(null);
      setParsedTasks([]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadSample = () => {
    const headers = "Title,Description,Priority,Status,Category,Progress,Due Date\n";
    const sampleRows = [
      'Refactor billing state,Clean up Redux code for invoice fetching,High,In Progress,Feature,60,2026-07-02\n',
      'Optimize asset delivery pipeline,Configure esbuild for production server,Medium,Todo,Work,0,2026-07-08\n',
      'Fix alignment bugs in header,Address spacing issues on iPad screens,Low,Completed,Bug,100,2026-06-28\n'
    ].join("");
    
    const blob = new Blob([headers + sampleRows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "task_tracker_sample.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ type: "spring", duration: 0.5 }}
          className={`relative w-full max-w-2xl rounded-3xl border shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh] ${
            isDark 
              ? "bg-slate-900/90 border-white/10 text-slate-100" 
              : "bg-white border-slate-200 text-slate-800"
          }`}
        >
          {/* Top visual border highlight */}
          <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500" />

          {/* Header */}
          <div className="p-6 border-b border-slate-500/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                <Database className="h-5 w-5 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold tracking-tight">Import Tasks via CSV</h3>
                <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  Bulk load backlog scope into active sprint.
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className={`p-2 rounded-xl border transition-all ${
                isDark 
                  ? "border-white/5 hover:bg-white/10 text-slate-400 hover:text-white" 
                  : "border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-800"
              } cursor-pointer`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto space-y-6 flex-grow">
            
            {/* Guide & Sample Download */}
            <div className={`p-4 rounded-2xl border flex items-center justify-between gap-4 text-xs ${
              isDark ? "bg-white/[0.01] border-white/5 text-slate-300" : "bg-slate-50 border-slate-150 text-slate-600"
            }`}>
              <div className="space-y-1">
                <span className="font-bold block text-indigo-400">CSV Structure Guide</span>
                <span>The first row must contain columns like: <code className="font-mono bg-slate-500/10 px-1 py-0.5 rounded text-indigo-400">Title</code>, <code className="font-mono bg-slate-500/10 px-1 py-0.5 rounded text-indigo-400">Description</code>, <code className="font-mono bg-slate-500/10 px-1 py-0.5 rounded text-indigo-400">Priority</code>, <code className="font-mono bg-slate-500/10 px-1 py-0.5 rounded text-indigo-400">Category</code>.</span>
              </div>
              <button
                onClick={handleDownloadSample}
                className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 font-semibold transition-all hover:scale-105 shrink-0 ${
                  isDark ? "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                } cursor-pointer`}
              >
                <Download className="h-3.5 w-3.5" />
                <span>Sample</span>
              </button>
            </div>

            {/* Dropzone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={triggerFileInput}
              className={`border-2 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                isDragging 
                  ? "border-indigo-500 bg-indigo-500/5 scale-[0.99]" 
                  : file 
                    ? "border-emerald-500/45 bg-emerald-500/5"
                    : isDark 
                      ? "border-white/10 bg-white/[0.01] hover:bg-white/[0.03] hover:border-indigo-500/30" 
                      : "border-slate-300 bg-slate-50/50 hover:bg-slate-100/50 hover:border-indigo-400"
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept=".csv"
                className="hidden"
              />

              {file ? (
                <div className="space-y-3">
                  <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto">
                    <FileText className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <p className="font-bold text-sm tracking-tight">{file.name}</p>
                    <p className={`text-xs mt-0.5 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      {(file.size / 1024).toFixed(1)} KB • Parsed successfully
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                    <Upload className="h-6 w-6 text-indigo-400" />
                  </div>
                  <div>
                    <p className="font-bold text-sm tracking-tight">Drag and drop your CSV file here</p>
                    <p className={`text-xs mt-1 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                      or click to browse local files (must be .csv format)
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Error banner */}
            {errorMsg && (
              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Preview Table of parsed entries */}
            {parsedTasks.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <span>Pre-import verification preview</span>
                  <span className="font-mono text-indigo-400 font-bold">{parsedTasks.length} tasks matching layout</span>
                </div>
                <div className={`border rounded-2xl overflow-hidden max-h-[180px] overflow-y-auto ${
                  isDark ? "border-white/5 bg-slate-950/30" : "border-slate-250 bg-slate-50"
                }`}>
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className={`border-b ${isDark ? "border-white/5 text-slate-400" : "border-slate-250 text-slate-500"}`}>
                        <th className="p-3 font-semibold">Title</th>
                        <th className="p-3 font-semibold">Priority</th>
                        <th className="p-3 font-semibold">Category</th>
                        <th className="p-3 font-semibold">Progress</th>
                        <th className="p-3 font-semibold">Due</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-500/5">
                      {parsedTasks.map((task, index) => (
                        <tr key={index} className={isDark ? "hover:bg-white/[0.02]" : "hover:bg-slate-100"}>
                          <td className="p-3 font-medium truncate max-w-[150px]" title={task.title}>{task.title}</td>
                          <td className="p-3 font-mono">{task.priority}</td>
                          <td className="p-3">{task.category || "Work"}</td>
                          <td className="p-3 font-mono">{task.progress}%</td>
                          <td className="p-3 font-mono text-slate-500">{task.dueDate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>

          {/* Footer */}
          <div className="p-6 border-t border-slate-500/10 flex items-center justify-end gap-3 bg-slate-950/10">
            <button
              onClick={onClose}
              disabled={isProcessing}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border ${
                isDark 
                  ? "border-white/10 text-slate-300 hover:bg-white/5" 
                  : "border-slate-250 text-slate-600 hover:bg-slate-50"
              } cursor-pointer transition-all`}
            >
              Cancel
            </button>
            <button
              onClick={handleCommitImport}
              disabled={parsedTasks.length === 0 || isProcessing}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 text-white bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 hover:scale-[1.01] transition-all cursor-pointer shadow-lg shadow-indigo-600/15`}
            >
              {isProcessing ? (
                <>
                  <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Importing...</span>
                </>
              ) : (
                <>
                  <CheckCircle className="h-4 w-4" />
                  <span>Commit Import</span>
                </>
              )}
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
