import React from 'react';

export function Badge({
  children,
  variant = 'gold', // 'gold' | 'emerald' | 'info' | 'warning' | 'critical' | 'outline'
  size = 'md', // 'sm' | 'md'
  className = ''
}) {
  const variants = {
    gold: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    info: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    warning: 'bg-amber-600/20 text-amber-200 border-amber-500/40',
    critical: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    outline: 'bg-slate-900/40 text-slate-300 border-slate-700'
  };

  const sizes = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3 py-1 text-xs font-semibold'
  };

  return (
    <span className={`inline-flex items-center rounded-full border backdrop-blur-md uppercase tracking-wider ${variants[variant] || variants.gold} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
}
