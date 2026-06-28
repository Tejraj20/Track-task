import { motion } from "motion/react";

interface LoadingSkeletonProps {
  isDark: boolean;
  count?: number;
}

export function LoadingSkeleton({ isDark, count = 3 }: LoadingSkeletonProps) {
  const cardBg = isDark ? "bg-slate-900/60 border border-white/5" : "bg-white/60 border border-slate-200";
  const pulseColor = isDark ? "bg-white/[0.04] animate-shimmer" : "bg-slate-200 animate-shimmer";

  return (
    <div className="space-y-6">
      
      {/* 1. SKELETON METRICS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Large completion skeleton */}
        <div className={`p-6 rounded-3xl ${cardBg} md:col-span-2 h-[134px] flex flex-col justify-between`}>
          <div className="flex justify-between items-start">
            <div className="space-y-2 w-1/2">
              <div className={`h-4 rounded ${pulseColor} animate-pulse`} />
              <div className={`h-8 rounded w-3/4 ${pulseColor} animate-pulse`} />
            </div>
            <div className={`h-11 w-11 rounded-2xl ${pulseColor} animate-pulse`} />
          </div>
          <div className={`h-3 rounded-full w-full ${pulseColor} animate-pulse`} />
        </div>

        {/* Regular stats box */}
        {[1, 2].map((i) => (
          <div key={i} className={`p-6 rounded-3xl ${cardBg} h-[134px] flex flex-col justify-between`}>
            <div className="flex justify-between items-start">
              <div className="space-y-2 w-3/4">
                <div className={`h-4 rounded ${pulseColor} animate-pulse`} />
                <div className={`h-8 rounded w-1/3 ${pulseColor} animate-pulse`} />
              </div>
              <div className={`h-11 w-11 rounded-2xl ${pulseColor} animate-pulse`} />
            </div>
            <div className={`h-3 rounded w-1/2 ${pulseColor} animate-pulse`} />
          </div>
        ))}

      </div>

      {/* 2. SKELETON TASKS CONTAINER */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: count }).map((_, idx) => (
          <div
            key={idx}
            className={`p-5 rounded-3xl h-[190px] flex flex-col justify-between ${cardBg} relative overflow-hidden`}
          >
            {/* Edge line placeholder */}
            <div className={`absolute top-0 left-0 bottom-0 w-[4px] ${pulseColor}`} />

            {/* Header row */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div className={`h-5 w-20 rounded-full ${pulseColor} animate-pulse`} />
                <div className={`h-5 w-16 rounded-full ${pulseColor} animate-pulse`} />
              </div>
              <div className={`h-6 rounded w-3/4 ${pulseColor} animate-pulse`} />
              <div className="space-y-1.5 mt-2">
                <div className={`h-3.5 rounded w-full ${pulseColor} animate-pulse`} />
                <div className={`h-3.5 rounded w-5/6 ${pulseColor} animate-pulse`} />
              </div>
            </div>

            {/* Footer row */}
            <div className="border-t border-slate-500/10 pt-4 flex justify-between items-center">
              <div className="flex items-center gap-1.5">
                <div className={`h-3.5 w-3.5 rounded-full ${pulseColor} animate-pulse`} />
                <div className={`h-3 w-20 rounded ${pulseColor} animate-pulse`} />
              </div>
              <div className="flex items-center gap-2">
                <div className={`h-7 w-7 rounded-lg ${pulseColor} animate-pulse`} />
                <div className={`h-7 w-7 rounded-lg ${pulseColor} animate-pulse`} />
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
