import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  CalendarDaysIcon,
  HomeIcon,
  ShieldCheckIcon,
  Squares2X2Icon,
  UserGroupIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { useAuth } from '../context/AuthContext';
import { classNames } from '../utils/helpers';

const roleItems = {
  student: [
    { label: 'Overview', to: '/student-dashboard', icon: Squares2X2Icon },
    { label: 'Discover Events', to: '/', icon: CalendarDaysIcon },
  ],
  organizer: [
    { label: 'Organizer Hub', to: '/organizer-dashboard', icon: Squares2X2Icon },
    { label: 'Published Events', to: '/', icon: CalendarDaysIcon },
  ],
  admin: [
    { label: 'Admin Overview', to: '/admin-dashboard', icon: ShieldCheckIcon },
    { label: 'Users', to: '/admin-dashboard?tab=users', icon: UserGroupIcon },
    { label: 'Review Events', to: '/admin-dashboard?tab=events', icon: CalendarDaysIcon },
  ],
};

export const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const location = useLocation();
  const items = [{ label: 'Home', to: '/', icon: HomeIcon }, ...(roleItems[user?.role] || [])];

  const isActive = (to) => {
    const [pathname] = to.split('?');
    return location.pathname === pathname;
  };

  return (
    <>
      <div
        onClick={onClose}
        className={classNames('fixed inset-0 z-40 bg-slate-950/40 transition lg:hidden', isOpen ? 'opacity-100' : 'pointer-events-none opacity-0')}
      />
      <aside
        className={classNames(
          'fixed inset-y-0 left-0 z-50 w-80 border-r border-white/10 bg-slate-950 px-6 py-6 text-white shadow-2xl transition-transform lg:sticky lg:top-[77px] lg:h-[calc(100vh-77px)] lg:w-72 lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="mb-8 flex items-center justify-between lg:hidden">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">Navigation</p>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-white/10">
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Workspace</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Operations Center</h2>
          <p className="mt-2 text-sm text-slate-300">Review registrations, track capacity, and manage event workflows in one place.</p>
        </div>

        <nav className="mt-8 space-y-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={classNames(
                  'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition',
                  isActive(item.to) ? 'bg-white text-slate-950 shadow-lg' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                )}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
