import React, { useState } from 'react';

export const TooltipProvider = ({ children }) => <>{children}</>;

export const Tooltip = ({ children }) => <div className="relative inline-block">{children}</div>;

export const TooltipTrigger = ({ children, asChild, ...props }) => (
  <div className="inline-block" {...props}>{children}</div>
);

export const TooltipContent = ({ children, className = '', ...props }) => (
  <div className={`absolute z-50 bottom-full mb-2 left-1/2 -translate-x-1/2 rounded-md bg-slate-900 text-white text-xs px-2 py-1 whitespace-nowrap ${className}`} {...props}>
    {children}
  </div>
);
