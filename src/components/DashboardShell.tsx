import React from 'react';
import { ArrowRightOnRectangleIcon, CalendarDaysIcon, HomeIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { clearSession, getStoredUser } from '../utils/authSession';

const roleNav = {
  student: [{ to: '/student', label: 'Student Dashboard', icon: HomeIcon }],
  organizer: [{ to: '/organizer', label: 'Organizer Dashboard', icon: CalendarDaysIcon }],
  admin: [{ to: '/admin', label: 'Admin Dashboard', icon: ShieldCheckIcon }],
};

const DashboardShell = () => {
  const navigate = useNavigate();
  const user = getStoredUser();
  const items = roleNav[(user?.role || 'student').toLowerCase() as keyof typeof roleNav] || roleNav.student;

  const handleLogout = () => {
    clearSession();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-transparent">
      <header className="sticky top-0 z-30 border-b border-white/60 bg-white/80 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-700">Event Management System</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Role-based dashboard workspace</h1>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Signed in as <span className="font-semibold text-slate-900">{user?.name || user?.email || 'User'}</span> with{' '}
                <span className="font-semibold uppercase text-slate-900">{user?.role || 'student'}</span> access.
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-[0_20px_45px_-28px_rgba(15,23,42,0.9)] transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              <ArrowRightOnRectangleIcon className="h-4 w-4" />
              Logout
            </button>
          </div>

          <nav className="grid gap-3 sm:grid-cols-2 xl:max-w-2xl">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    'flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition',
                    isActive
                      ? 'bg-slate-950 text-white shadow-[0_18px_40px_-22px_rgba(15,23,42,0.95)]'
                      : 'bg-white text-slate-600 shadow-sm hover:text-slate-950',
                  ].join(' ')
                }
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardShell;
