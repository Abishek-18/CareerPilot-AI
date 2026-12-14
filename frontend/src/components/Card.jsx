import React from 'react';

export function Card({
  children,
  className = '',
  hoverEffect = false,
  glass = true,
  padding = 'p-6',
  header,
  footer,
  ...props
}) {
  return (
    <div
      className={`
        rounded-2xl border transition-all duration-300 overflow-hidden
        ${glass ? 'glass-panel border-slate-800/80 shadow-xl' : 'bg-slate-900 border-slate-800'}
        ${hoverEffect ? 'hover:border-slate-700 hover:shadow-2xl hover:-translate-y-0.5' : ''}
        ${className}
      `}
      {...props}
    >
      {header && (
        <div className="px-6 py-4 border-b border-slate-800/80 bg-slate-900/40 flex items-center justify-between">
          {header}
        </div>
      )}

      <div className={padding}>
        {children}
      </div>

      {footer && (
        <div className="px-6 py-3.5 border-t border-slate-800/80 bg-slate-900/40 text-xs text-slate-400">
          {footer}
        </div>
      )}
    </div>
  );
}

export default Card;
