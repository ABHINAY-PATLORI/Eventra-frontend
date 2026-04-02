import React, { useEffect } from 'react';
import { ArrowRightIcon, CalendarDaysIcon, ShieldCheckIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { Link, useNavigate } from 'react-router-dom';
import { getRoleRoute, getStoredToken, getStoredUser } from '../utils/authSession';

const LandingPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = getStoredToken();
    const user = getStoredUser();
    if (token && user?.role) {
      navigate(getRoleRoute(user.role), { replace: true });
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(6,182,212,0.16),_transparent_22%),radial-gradient(circle_at_top_right,_rgba(168,85,247,0.12),_transparent_20%),linear-gradient(180deg,_#f8fafc_0%,_#eef4ff_48%,_#f8fafc_100%)] px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
        <div className="grid w-full max-w-5xl gap-8 overflow-hidden rounded-[40px] border border-white/70 bg-white/80 shadow-[0_40px_120px_-48px_rgba(15,23,42,0.45)] backdrop-blur xl:grid-cols-[1.08fr_0.92fr]">
          <section className="bg-slate-950 px-8 py-10 text-white sm:px-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.32em] text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Campus Event Platform
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">Professional event operations, approvals, and participation in one place.</h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Launch a polished event management experience with email OTP authentication, role-based dashboards, and clear workflows for students, organizers, and admins.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                <CalendarDaysIcon className="h-6 w-6 text-cyan-300" />
                <p className="mt-4 text-lg font-semibold">Live events</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">Students can browse approved events and participate instantly.</p>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                <SparklesIcon className="h-6 w-6 text-violet-300" />
                <p className="mt-4 text-lg font-semibold">Organizer tools</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">Create, update, and manage submissions with a clean SaaS workflow.</p>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                <ShieldCheckIcon className="h-6 w-6 text-emerald-300" />
                <p className="mt-4 text-lg font-semibold">Admin review</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">Approve or reject pending events from a protected moderation view.</p>
              </div>
            </div>
          </section>

          <section className="flex items-center px-6 py-8 sm:px-8">
            <div className="w-full rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_24px_80px_-45px_rgba(15,23,42,0.35)]">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">Welcome</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">Event Management System</h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">Start with OTP-based access and move into the workspace that matches your role.</p>

              <div className="mt-8 space-y-4">
                <Link
                  to="/login"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Login
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  to="/register"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
                >
                  Register
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
