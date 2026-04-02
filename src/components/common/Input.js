import React from 'react';
import { classNames } from '../../utils/helpers';

const fieldClassName =
  'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-4 focus:ring-slate-100 disabled:cursor-not-allowed disabled:bg-slate-50';

const FieldWrapper = ({ label, error, hint, required, children }) => (
  <div className="space-y-2">
    {label ? (
      <label className="block text-sm font-medium text-slate-700">
        {label}
        {required ? <span className="ml-1 text-rose-500">*</span> : null}
      </label>
    ) : null}
    {children}
    {error ? <p className="text-sm text-rose-600">{error}</p> : hint ? <p className="text-sm text-slate-500">{hint}</p> : null}
  </div>
);

export const Input = ({ label, error, hint, required, className, ...props }) => (
  <FieldWrapper label={label} error={error} hint={hint} required={required}>
    <input
      className={classNames(fieldClassName, error && 'border-rose-300 focus:border-rose-400 focus:ring-rose-50', className)}
      {...props}
    />
  </FieldWrapper>
);

export const TextArea = ({ label, error, hint, required, className, rows = 5, ...props }) => (
  <FieldWrapper label={label} error={error} hint={hint} required={required}>
    <textarea
      rows={rows}
      className={classNames(fieldClassName, 'resize-y', error && 'border-rose-300 focus:border-rose-400 focus:ring-rose-50', className)}
      {...props}
    />
  </FieldWrapper>
);

export const Select = ({ label, error, hint, required, className, children, options = [], placeholder = 'Select an option', ...props }) => (
  <FieldWrapper label={label} error={error} hint={hint} required={required}>
    <select
      className={classNames(fieldClassName, error && 'border-rose-300 focus:border-rose-400 focus:ring-rose-50', className)}
      {...props}
    >
      <option value="">{placeholder}</option>
      {children || options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </FieldWrapper>
);

export default Input;
