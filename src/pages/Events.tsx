import React, { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import {
  ArrowPathIcon,
  CalendarDaysIcon,
  ChartBarSquareIcon,
  ExclamationTriangleIcon,
  SparklesIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import EventTable from '../components/EventTable';
import api from '../services/api';
import { EventItem } from '../types';

const normalizeEventsResponse = (payload: any): EventItem[] => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.data?.content)) {
    return payload.data.content;
  }

  if (Array.isArray(payload?.content)) {
    return payload.content;
  }

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  if (Array.isArray(payload?.items)) {
    return payload.items;
  }

  return [];
};

const getUserFriendlyErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as any;
    const status = axiosError.response?.status;

    if (status === 401) {
      return 'Your session has expired or you are not authorized to view events. Please sign in again and retry.';
    }

    if (status === 404) {
      return 'We could not find the events service. Please check that the backend API is running at http://localhost:8080/api/events.';
    }

    if (status && status >= 500) {
      return 'The event service is having trouble right now. Please try again in a moment.';
    }

    if (!axiosError.response) {
      return 'We could not reach the event service at http://localhost:8080/api/events. Please make sure the backend is running and try again.';
    }
  }

  return 'We could not load events right now. Please try again.';
};

const statCards = [
  {
    key: 'total',
    label: 'Total Events',
    accent: 'from-cyan-500 via-sky-500 to-blue-600',
    glow: 'shadow-[0_28px_70px_-34px_rgba(14,165,233,0.95)]',
    icon: CalendarDaysIcon,
  },
  {
    key: 'planned',
    label: 'Active Plans',
    accent: 'from-violet-500 via-fuchsia-500 to-pink-500',
    glow: 'shadow-[0_28px_70px_-34px_rgba(168,85,247,0.95)]',
    icon: SparklesIcon,
  },
  {
    key: 'totalCapacity',
    label: 'Capacity',
    accent: 'from-emerald-500 via-teal-500 to-cyan-500',
    glow: 'shadow-[0_28px_70px_-34px_rgba(16,185,129,0.95)]',
    icon: ChartBarSquareIcon,
  },
  {
    key: 'totalAttendees',
    label: 'Attendees',
    accent: 'from-amber-400 via-orange-500 to-rose-500',
    glow: 'shadow-[0_28px_70px_-34px_rgba(249,115,22,0.95)]',
    icon: UserGroupIcon,
  },
] as const;

const EventsPage = () => {
  const [events, setEvents] = useState([] as EventItem[]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get('/events');
      console.log('Events API response:', response);
      const data = normalizeEventsResponse(response.data);
      setEvents(data);
    } catch (err: unknown) {
      console.error('Events API request failed:', err);
      setError(getUserFriendlyErrorMessage(err));
      setEvents([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const stats = useMemo(() => {
    const totalCapacity = events.reduce((sum, item) => sum + Number(item.capacity || 0), 0);
    const totalAttendees = events.reduce((sum, item) => sum + Number(item.attendees || 0), 0);
    return {
      total: events.length,
      planned: events.filter((item) => (item.status || '').toLowerCase() !== 'cancelled').length,
      totalCapacity,
      totalAttendees,
    };
  }, [events]);

  return (
    <section className="space-y-8">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <article key={card.key} className={`relative overflow-hidden rounded-[30px] bg-gradient-to-br ${card.accent} p-[1px] ${card.glow}`}>
            <div className="relative h-full rounded-[29px] bg-slate-950/90 p-6 text-white">
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/12 to-transparent" />
              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-white/70">{card.label}</p>
                  <p className="mt-6 text-4xl font-semibold tracking-tight">{stats[card.key]}</p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3">
                  <card.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.9fr)]">
        <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)] backdrop-blur">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-700">Events API</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Upcoming events</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Track what is scheduled, where it is happening, and how seat demand is trending across your event portfolio.</p>
            </div>
            <button
              onClick={loadEvents}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-[0_20px_45px_-28px_rgba(15,23,42,0.9)] transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              <ArrowPathIcon className="h-4 w-4" />
              Reload events
            </button>
          </div>

          {!loading && error ? (
            <div className="mt-6 rounded-[28px] border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-5 text-amber-950">
              <div className="flex items-start gap-3">
                <div className="rounded-2xl bg-amber-100 p-2">
                  <ExclamationTriangleIcon className="h-5 w-5 text-amber-700" />
                </div>
                <div>
                  <p className="font-semibold">Events could not be loaded</p>
                  <p className="mt-1 text-sm leading-6 text-amber-900/80">{error}</p>
                </div>
              </div>
              <button
                onClick={loadEvents}
                className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-amber-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-800"
              >
                <ArrowPathIcon className="h-4 w-4" />
                Retry request
              </button>
            </div>
          ) : null}
          {!error ? <EventTable events={events} loading={loading} /> : null}
        </div>

        <aside className="space-y-6">
          <div className="rounded-[32px] border border-slate-200/70 bg-slate-950 p-6 text-white shadow-[0_32px_100px_-48px_rgba(15,23,42,0.95)]">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Operations Snapshot</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight">Keep your event pipeline balanced</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">Use this dashboard to spot capacity gaps early, monitor participation, and keep schedules clean across campus programs.</p>
            <div className="mt-6 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Most important</p>
                <p className="mt-2 text-sm font-semibold text-white">Watch attendee growth against available capacity.</p>
              </div>
              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">Recommendation</p>
                <p className="mt-2 text-sm font-semibold text-white">Refresh this page before operational reviews to get current backend numbers.</p>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)]">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-cyan-50 p-3 text-cyan-700">
                <ChartBarSquareIcon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-950">Data source</p>
                <p className="text-sm text-slate-500">`/api/events` endpoint</p>
              </div>
            </div>
            <div className="mt-5 rounded-[24px] bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Dashboard note</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Stat cards summarize the live collection shown in the event grid, so they stay aligned with what the backend returns.</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default EventsPage;
