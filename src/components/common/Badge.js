import React from 'react';
import { classNames } from '../../utils/helpers';

const variants = {
  primary: 'bg-slate-900 text-white',
  success: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  warning: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  danger: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
  info: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200',
  gray: 'bg-slate-100 text-slate-700 ring-1 ring-slate-200',
};

export const Badge = ({ children, variant = 'gray', className = '' }) => (
  <span
    className={classNames(
      'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]',
      variants[variant],
      className
    )}
  >
    {children}
  </span>
);

export default Badge;
