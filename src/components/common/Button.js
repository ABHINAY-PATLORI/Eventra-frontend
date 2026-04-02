import React from 'react';
import { classNames } from '../../utils/helpers';

const variants = {
  primary: 'bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-400',
  secondary: 'bg-white text-slate-900 ring-1 ring-inset ring-slate-200 hover:bg-slate-50 focus:ring-slate-300',
  outline: 'bg-transparent text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 focus:ring-slate-300',
  ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:ring-slate-300',
  success: 'bg-emerald-600 text-white hover:bg-emerald-500 focus:ring-emerald-300',
  danger: 'bg-rose-600 text-white hover:bg-rose-500 focus:ring-rose-300',
  soft: 'bg-slate-100 text-slate-700 hover:bg-slate-200 focus:ring-slate-300',
};

const sizes = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-5 text-base',
};

export const Button = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  ...props
}) => (
  <button
    className={classNames(
      'inline-flex items-center justify-center gap-2 rounded-2xl font-medium shadow-sm transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60',
      variants[variant],
      sizes[size],
      fullWidth && 'w-full',
      className
    )}
    disabled={disabled}
    {...props}
  >
    {children}
  </button>
);

export default Button;
