import React from 'react';

export const Loader = ({ size = 'md' }) => {
  const map = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-[3px]',
    lg: 'h-12 w-12 border-4',
  };

  return <span className={`${map[size]} inline-block animate-spin rounded-full border-slate-200 border-t-slate-900`} />;
};

export const PageLoader = () => (
  <div className="flex min-h-[60vh] items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <Loader size="lg" />
      <p className="text-sm font-medium text-slate-500">Loading your workspace...</p>
    </div>
  </div>
);

export const SkeletonLoader = ({ count = 3, className = '' }) => (
  <div className={className}>
    {Array.from({ length: count }).map((_, index) => (
      <div
        key={index}
        className="mb-4 h-36 animate-pulse rounded-[28px] border border-slate-200 bg-gradient-to-r from-slate-100 via-slate-50 to-slate-100"
      />
    ))}
  </div>
);

export default Loader;
