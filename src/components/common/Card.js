import React from 'react';
import { classNames } from '../../utils/helpers';

export const Card = ({ className, children, ...props }) => (
  <div
    className={classNames(
      'rounded-[28px] border border-slate-200 bg-white shadow-[0_20px_60px_-40px_rgba(15,23,42,0.45)]',
      className
    )}
    {...props}
  >
    {children}
  </div>
);

export const CardHeader = ({ className, children }) => (
  <div className={classNames('border-b border-slate-100 px-6 py-5', className)}>{children}</div>
);

export const CardBody = ({ className, children }) => (
  <div className={classNames('px-6 py-5', className)}>{children}</div>
);

export const CardFooter = ({ className, children }) => (
  <div className={classNames('border-t border-slate-100 px-6 py-4', className)}>{children}</div>
);

export default Card;
