import React from 'react';

export const Progress = ({ value = 0, className = '', ...props }) => (
  <div className={`relative h-3 w-full overflow-hidden rounded-full bg-slate-100 ${className}`} {...props}>
    <div className="h-full bg-slate-900 transition-all duration-500" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
  </div>
);
