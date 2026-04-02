import React, { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRightOnRectangleIcon,
  Bars3BottomLeftIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';
import { useAuth } from '../context/AuthContext';
import { getInitials } from '../utils/helpers';

export const Navbar = ({ onMenuToggle }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const dashboardLabel = useMemo(() => {
    if (!user) return null;
    if (user.role === 'student') return 'Student Dashboard';
    if (user.role === 'organizer') return 'Organizer Dashboard';
    return 'Admin Panel';
  }, [user]);

  const dashboardRoute = useMemo(() => {
    if (!user) return '/login';
    if (user.role === 'student') return '/student-dashboard';
    if (user.role === 'organizer') return '/organizer-dashboard';
    return '/admin-dashboard';
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button onClick={onMenuToggle} className="rounded-2xl p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden">
            <Bars3BottomLeftIcon className="h-6 w-6" />
          </button>
          <Link to="/" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-900 text-sm font-semibold text-white shadow-lg shadow-slate-300">CE</div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Campus Suite</p>
              <h1 className="text-lg font-semibold text-slate-900">College Events</h1>
            </div>
          </Link>
        </div>

        <div className="hidden flex-1 lg:flex lg:max-w-xl">
          {location.pathname === '/' ? (
            <div className="relative w-full">
              <MagnifyingGlassIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                placeholder="Search events, venues, or workshops"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-100"
              />
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <Link to="/login" className="rounded-2xl px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
                Sign In
              </Link>
              <Link to="/register" className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800">
                Create account
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm transition hover:border-slate-300"
              >
                <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-sm font-semibold text-white">
                  {getInitials(user.name)}
                </div>
                <div className="hidden text-left sm:block">
                  <p className="text-sm font-medium text-slate-900">{user.name}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{user.role}</p>
                </div>
                <ChevronDownIcon className="h-4 w-4 text-slate-500" />
              </button>

              {menuOpen ? (
                <div className="absolute right-0 mt-3 w-64 rounded-3xl border border-slate-200 bg-white p-3 shadow-2xl">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                    <p className="mt-1 text-sm text-slate-500">{user.email}</p>
                  </div>
                  <div className="mt-3 space-y-1">
                    <Link
                      to={dashboardRoute}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                    >
                      {dashboardLabel}
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                    >
                      <ArrowRightOnRectangleIcon className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
