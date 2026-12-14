import React from 'react';

const statusStyles = {
  // Application statuses
  Applied: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Shortlisted: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Interview: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  Selected: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Rejected: 'bg-rose-500/10 text-rose-400 border-rose-500/20',

  // Job Types & Levels
  'Full-time': 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  'Part-time': 'bg-sky-500/10 text-sky-400 border-sky-500/20',
  Contract: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  Remote: 'bg-teal-500/10 text-teal-400 border-teal-500/20',
  Internship: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  
  // Roles
  seeker: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  admin: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  
  // Defaults
  default: 'bg-slate-800 text-slate-300 border-slate-700',
};

export function Badge({ children, variant, className = '' }) {
  const styleKey = variant || children;
  const badgeStyle = statusStyles[styleKey] || statusStyles.default;

  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border tracking-wide
        ${badgeStyle}
        ${className}
      `}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-75 animate-pulse" />
      {children}
    </span>
  );
}

export default Badge;
