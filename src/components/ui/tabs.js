import React, { createContext, useContext, useState } from 'react';

const TabsContext = createContext({});

export const Tabs = ({ children, defaultValue, value, onValueChange, className = '', ...props }) => {
  const [activeTab, setActiveTab] = useState(defaultValue || '');
  const current = value !== undefined ? value : activeTab;
  const handleChange = (val) => { setActiveTab(val); onValueChange && onValueChange(val); };
  return (
    <TabsContext.Provider value={{ current, handleChange }}>
      <div className={className} {...props}>{children}</div>
    </TabsContext.Provider>
  );
};
export const TabsList = ({ children, className = '', ...props }) => (
  <div className={`inline-flex h-10 items-center justify-center rounded-md bg-slate-100 p-1 ${className}`} {...props}>{children}</div>
);
export const TabsTrigger = ({ children, value, className = '', ...props }) => {
  const { current, handleChange } = useContext(TabsContext);
  const active = current === value;
  return (
    <button onClick={() => handleChange(value)} className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all ${active ? 'bg-white shadow text-slate-900' : 'text-slate-500 hover:text-slate-900'} ${className}`} {...props}>
      {children}
    </button>
  );
};
export const TabsContent = ({ children, value, className = '', ...props }) => {
  const { current } = useContext(TabsContext);
  if (current !== value) return null;
  return <div className={`mt-2 ${className}`} {...props}>{children}</div>;
};
