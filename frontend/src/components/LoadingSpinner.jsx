import React from 'react';
import { Loader2 } from 'lucide-react';

export function LoadingSpinner({ size = 'md', label = 'Loading...' }) {
  const sizeMap = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-3">
      <Loader2 className={`${sizeMap[size] || sizeMap.md} text-brand-500 animate-spin`} />
      {label && <p className="text-xs text-slate-400 font-medium animate-pulse">{label}</p>}
    </div>
  );
}

export function SkeletonLoader({ lines = 3, className = '' }) {
  return (
    <div className={`space-y-3 animate-pulse ${className}`}>
      {Array.from({ length: lines }).map((_, idx) => (
        <div
          key={idx}
          className="h-4 bg-slate-800/80 rounded-lg"
          style={{ width: `${100 - idx * 15}%` }}
        />
      ))}
    </div>
  );
}

export default LoadingSpinner;
