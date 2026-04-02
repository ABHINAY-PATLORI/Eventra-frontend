import React from 'react';
import { ArrowRightIcon, CalendarDaysIcon, ChartBarSquareIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

const dashboardCards = [
  {
    title: 'Events Workspace',
    description: 'Review your live events table, capacity stats, and venue schedule from the dashboard shell.',
    icon: CalendarDaysIcon,
    tone: 'from-cyan-500 via-sky-500 to-blue-600',
    to: '/events',
  },
  {
    title: 'Operational Insights',
    description: 'Move from OTP login straight into a clean admin workspace with focused navigation.',
    icon: ChartBarSquareIcon,
    tone: 'from-fuchsia-500 via-violet-500 to-indigo-600',
    to: '/budget',
  },
  {
    title: 'Protected Access',
    description: 'This route stays locked until a token is stored after OTP verification.',
    icon: ShieldCheckIcon,
    tone: 'from-emerald-500 via-teal-500 to-cyan-500',
    to: '/bookings',
  },
];

const DashboardPage = () => {
  return (
    <section className="space-y-8">
      <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)] backdrop-blur sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-700">Protected Dashboard</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Welcome to your OTP-secured workspace</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
          You are signed in using email OTP. From here, you can manage events, review budgets, and monitor bookings from the main dashboard sections.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {dashboardCards.map((card) => (
          <article key={card.title} className={`overflow-hidden rounded-[30px] bg-gradient-to-br ${card.tone} p-[1px] shadow-[0_28px_70px_-34px_rgba(15,23,42,0.55)]`}>
            <div className="h-full rounded-[29px] bg-slate-950/90 p-6 text-white">
              <div className="flex items-start justify-between gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                  <card.icon className="h-6 w-6" />
                </div>
                <Link
                  to={card.to}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white/15"
                >
                  Open
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </Link>
              </div>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{card.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default DashboardPage;
