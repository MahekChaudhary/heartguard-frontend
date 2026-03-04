import React, { useState, useRef, useEffect } from 'react';

const SelectContext = React.createContext({});

export const Select = ({ children, value, onValueChange, defaultValue }) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(defaultValue || '');
  const ref = useRef(null);

  const current = value !== undefined ? value : selected;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (val) => {
    setSelected(val);
    setOpen(false);
    onValueChange && onValueChange(val);
  };

  return (
    <SelectContext.Provider value={{ current, handleChange, open, setOpen }}>
      <div className="relative" ref={ref}>{children}</div>
    </SelectContext.Provider>
  );
};

export const SelectTrigger = ({ children, className = '', ...props }) => {
  const { open, setOpen } = React.useContext(SelectContext);
  return (
    <button
      type="button"
      onClick={() => setOpen(!open)}
      className={`flex h-10 w-full items-center justify-between rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 ${className}`}
      {...props}
    >
      {children}
      <span className="text-slate-400">{open ? '▲' : '▼'}</span>
    </button>
  );
};

export const SelectValue = ({ placeholder = 'Select...' }) => {
  const { current } = React.useContext(SelectContext);
  return <span className={current ? 'text-slate-900' : 'text-slate-400'}>{current || placeholder}</span>;
};

export const SelectContent = ({ children, className = '', ...props }) => {
  const { open } = React.useContext(SelectContext);
  if (!open) return null;
  return (
    <div className={`absolute z-50 mt-1 w-full rounded-md border border-slate-200 bg-white shadow-lg max-h-48 overflow-y-auto ${className}`} {...props}>
      {children}
    </div>
  );
};

export const SelectItem = ({ children, value, className = '', ...props }) => {
  const { handleChange, current } = React.useContext(SelectContext);
  return (
    <div
      onClick={() => handleChange(value)}
      className={`cursor-pointer px-3 py-2 text-sm hover:bg-slate-100 ${current === value ? 'bg-slate-50 font-medium' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};