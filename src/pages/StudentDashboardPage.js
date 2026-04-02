import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarDaysIcon, FunnelIcon, TrophyIcon } from '@heroicons/react/24/outline';
import { Loader } from '../components/common/Loader';
import portalService from '../services/portalService';
import { extractMetadata } from '../utils/eventPresentation';

const formatDate = (value) => {
  if (!value) return 'TBD';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString();
};

const StudentDashboardPage = () => {
  const [events, setEvents] = useState([]);
  const [myEvents, setMyEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submittingId, setSubmittingId] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setMessage({ type: '', text: '' });
      const [approvedEvents, history] = await Promise.all([
        portalService.getApprovedEvents(),
        portalService.getStudentHistory(),
      ]);
      setEvents(approvedEvents);
      setMyEvents(history);
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Unable to load the student dashboard.' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const categories = useMemo(() => {
    const values = events.map((event) => extractMetadata(event.description).category);
    return ['all', ...new Set(values)];
  }, [events]);

  const upcomingEvents = useMemo(() => {
    return events.filter((event) => {
      const meta = extractMetadata(event.description);
      const matchesCategory = categoryFilter === 'all' || meta.category === categoryFilter;
      const matchesDate = !dateFilter || event.date === dateFilter;
      return matchesCategory && matchesDate;
    });
  }, [categoryFilter, dateFilter, events]);

  const pastEvents = useMemo(() => {
    const now = new Date();
    return myEvents.filter((item) => {
      const date = new Date(item.timestamp || item.createdAt || Date.now());
      return date < now;
    });
  }, [myEvents]);

  const handleParticipate = async (eventId) => {
    try {
      setSubmittingId(eventId);
      setMessage({ type: '', text: '' });
      await portalService.participate(eventId);
      setMessage({ type: 'success', text: 'You have been registered successfully.' });
      await loadDashboard();
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Unable to register for this event.' });
    } finally {
      setSubmittingId(null);
    }
  };

  const messageStyles =
    message.type === 'error'
      ? 'border-rose-200 bg-rose-50 text-rose-700'
      : 'border-emerald-200 bg-emerald-50 text-emerald-700';

  return (
    <section className="space-y-8">
      <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)] backdrop-blur sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-700">Student Dashboard</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Browse events, register, and track your participation history</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
          Explore approved events, filter by category or date, and keep your event journey visible in one polished student workspace.
        </p>
      </div>

      {message.text ? <div className={`rounded-2xl border px-4 py-3 text-sm ${messageStyles}`}>{message.text}</div> : null}

      <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Upcoming Approved Events</p>
            <h3 className="mt-2 text-2xl font-semibold text-slate-950">Discover what’s next</h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="relative">
              <FunnelIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100">
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All categories' : category}
                  </option>
                ))}
              </select>
            </div>
            <input
              type="date"
              value={dateFilter}
              onChange={(event) => setDateFilter(event.target.value)}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
            />
          </div>
        </div>

        {loading ? (
          <div className="mt-8 flex items-center justify-center py-16">
            <Loader size="lg" />
          </div>
        ) : upcomingEvents.length === 0 ? (
          <div className="mt-8 rounded-[28px] border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
            <CalendarDaysIcon className="mx-auto h-10 w-10 text-slate-300" />
            <p className="mt-4 text-lg font-semibold text-slate-900">No events match these filters</p>
            <p className="mt-2 text-sm text-slate-500">Try another category or remove the date filter to see more approved events.</p>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 xl:grid-cols-2">
            {upcomingEvents.map((event) => {
              const meta = extractMetadata(event.description);
              return (
                <article key={event.id} className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-5 shadow-[0_16px_50px_-38px_rgba(15,23,42,0.35)]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-700">{meta.category}</p>
                      <h4 className="mt-3 text-xl font-semibold text-slate-950">{event.title}</h4>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">{event.status}</span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-600">{meta.summary}</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-slate-50 px-4 py-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Date</p>
                      <p className="mt-2 font-semibold text-slate-900">{formatDate(event.date)}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 px-4 py-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Eligibility</p>
                      <p className="mt-2 font-semibold text-slate-900">{meta.eligibility}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-950 px-4 py-4 text-white">
                      <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Register</p>
                      <button
                        type="button"
                        onClick={() => handleParticipate(event.id)}
                        disabled={submittingId === event.id}
                        className="mt-2 inline-flex items-center rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {submittingId === event.id ? 'Submitting...' : 'Participate'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)]">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">My Events</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-950">Registered events</h3>
          <div className="mt-6 space-y-3">
            {myEvents.length === 0 ? (
              <p className="rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-500">You have not registered for any events yet.</p>
            ) : (
              myEvents.map((item) => (
                <div key={item.id} className="rounded-2xl border border-slate-200 px-4 py-4">
                  <p className="font-semibold text-slate-950">{item.eventTitle}</p>
                  <p className="mt-1 text-sm text-slate-500">Status: {item.status}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200/70 bg-slate-950 p-6 text-white shadow-[0_32px_100px_-48px_rgba(15,23,42,0.95)]">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200">History</p>
          <h3 className="mt-2 text-2xl font-semibold">Past events and prizes</h3>
          <div className="mt-6 space-y-3">
            {pastEvents.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-300">No completed event history yet.</div>
            ) : (
              pastEvents.map((item) => (
                <div key={item.id} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                  <p className="font-semibold text-white">{item.eventTitle}</p>
                  <p className="mt-1 text-sm text-slate-300">Attended</p>
                </div>
              ))
            )}
            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-4">
              <div className="flex items-center gap-2 text-cyan-100">
                <TrophyIcon className="h-5 w-5" />
                <p className="font-semibold">Prizes</p>
              </div>
              <p className="mt-2 text-sm text-slate-200">No prize records are currently provided by the backend, so this section is ready for future data.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentDashboardPage;
