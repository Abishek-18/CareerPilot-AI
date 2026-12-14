import React from 'react';

export function SkeletonLoader({ count = 3, type = 'card' }) {
  if (type === 'card') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="glass-panel p-6 rounded-2xl border border-slate-800 animate-pulse space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-slate-800" />
              <div className="space-y-2 flex-1">
                <div className="h-4 bg-slate-800 rounded w-3/4" />
                <div className="h-3 bg-slate-800/60 rounded w-1/2" />
              </div>
            </div>
            <div className="space-y-2 py-2">
              <div className="h-3 bg-slate-800/80 rounded" />
              <div className="h-3 bg-slate-800/60 rounded w-5/6" />
            </div>
            <div className="flex justify-between items-center pt-2">
              <div className="h-6 w-16 bg-slate-800 rounded-full" />
              <div className="h-8 w-24 bg-slate-800 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3 animate-pulse">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="h-4 bg-slate-800 rounded-lg"
          style={{ width: `${100 - idx * 10}%` }}
        />
      ))}
    </div>
  );
}

export default SkeletonLoader;
