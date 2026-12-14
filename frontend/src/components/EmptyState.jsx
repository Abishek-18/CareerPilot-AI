import React from 'react';
import { FolderOpen } from 'lucide-react';
import Button from './Button';

export function EmptyState({
  icon: Icon = FolderOpen,
  title = 'No items found',
  description = 'There are no records available to display at this moment.',
  actionLabel,
  onAction,
  className = '',
}) {
  return (
    <div className={`glass-panel rounded-2xl p-12 text-center flex flex-col items-center justify-center max-w-md mx-auto ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-brand-500/10 text-brand-400 border border-brand-500/20 flex items-center justify-center mb-4">
        <Icon className="w-7 h-7" />
      </div>
      
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-xs text-slate-400 leading-relaxed mb-6">{description}</p>
      
      {actionLabel && onAction && (
        <Button onClick={onAction} size="sm" variant="primary">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export default EmptyState;
