import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  BanknotesIcon,
  CalendarDaysIcon,
  BuildingOffice2Icon,
  TicketIcon,
} from '@heroicons/react/24/outline';

const navItems = [
  { to: '/events', label: 'Events', icon: CalendarDaysIcon },
  { to: '/venues', label: 'Venues', icon: BuildingOffice2Icon },
  { to: '/budget', label: 'Budget', icon: BanknotesIcon },
  { to: '/bookings', label: 'Bookings', icon: TicketIcon },
];

const navClassName = ({ isActive }: { isActive: boolean }) =>
  [
    'group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-all duration-200',
    isActive
      ? 'bg-slate-950 text-white shadow-[0_18px_40px_-22px_rgba(15,23,42,0.95)]'
      : 'text-slate-600 hover:bg-white hover:text-slate-900 hover:shadow-[0_18px_40px_-26px_rgba(15,23,42,0.45)]',
  ].join(' ');

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-transparent">
      <header className="sticky top-0 z-30 border-b border-white/50 bg-slate-950/85 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.32em] text-cyan-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Admin Workspace
              </div>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Event Management Dashboard</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Manage your events efficiently.
              </p>
          </div>

          <nav className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={navClassName}>
                <item.icon className="h-5 w-5 shrink-0" />
                <div>
                  <p>{item.label}</p>
                  <p className="text-xs font-medium text-inherit/70">{item.to.replace('/', '').toUpperCase()}</p>
                </div>
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
