import React, { useState } from 'react';

export const Accordion = ({ children, type = 'single', className = '', ...props }) => (
  <div className={`space-y-2 ${className}`} {...props}>{children}</div>
);
export const AccordionItem = ({ children, value, className = '', ...props }) => (
  <div className={`border border-slate-200 rounded-lg ${className}`} {...props}>{children}</div>
);
export const AccordionTrigger = ({ children, className = '', onClick, ...props }) => (
  <button onClick={onClick} className={`flex w-full items-center justify-between p-4 text-left font-medium hover:bg-slate-50 rounded-lg transition-colors ${className}`} {...props}>
    {children}
    <span className="ml-2 text-slate-400">▼</span>
  </button>
);
export const AccordionContent = ({ children, className = '', ...props }) => (
  <div className={`px-4 pb-4 text-sm text-slate-600 ${className}`} {...props}>{children}</div>
);
