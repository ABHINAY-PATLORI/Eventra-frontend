import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowPathIcon,
  BuildingOffice2Icon,
  ExclamationTriangleIcon,
  GlobeAltIcon,
  MapPinIcon,
  Squares2X2Icon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import { fetchCollection } from '../services/api';
import { VenueItem } from '../types';

const venueCards = [
  {
    key: 'count',
    label: 'Venue Count',
    accent: 'from-fuchsia-500 via-violet-500 to-indigo-600',
    glow: 'shadow-[0_28px_70px_-34px_rgba(139,92,246,0.95)]',
    icon: BuildingOffice2Icon,
  },
  {
    key: 'capacity',
    label: 'Combined Capacity',
    accent: 'from-cyan-500 via-sky-500 to-blue-600',
    glow: 'shadow-[0_28px_70px_-34px_rgba(14,165,233,0.95)]',
    icon: UserGroupIcon,
  },
  {
    key: 'active',
    label: 'Active Spaces',
    accent: 'from-emerald-500 via-teal-500 to-cyan-500',
    glow: 'shadow-[0_28px_70px_-34px_rgba(16,185,129,0.95)]',
    icon: GlobeAltIcon,
  },
] as const;

const VenuesPage = () => {
  const [venues, setVenues] = useState([] as VenueItem[]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadVenues = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = (await fetchCollection(['/venues'], 'Venues')) as VenueItem[];
      setVenues(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load venues.');
      setVenues([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadVenues();
  }, [loadVenues]);

  const totalCapacity = useMemo(() => venues.reduce((sum, venue) => sum + Number(venue.capacity || 0), 0), [venues]);
  const activeSpaces = useMemo(
    () => venues.filter((venue) => (venue.status || '').toLowerCase() !== 'inactive').length,
    [venues]
  );

  const stats = {
    count: venues.length,
    capacity: totalCapacity,
    active: activeSpaces,
  };

  return (
    <section className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {venueCards.map((card) => (
          <article key={card.key} className={`relative overflow-hidden rounded-[30px] bg-gradient-to-br ${card.accent} p-[1px] ${card.glow}`}>
            <div className="rounded-[29px] bg-slate-950/90 p-6 text-white">
              <div className="flex items-start justify-between gap-4">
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

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.75fr)_minmax(280px,0.85fr)]">
        <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)] backdrop-blur">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-700">Venue Directory</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Available venues</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Browse the physical spaces backing your schedule and compare room readiness, location, and available capacity at a glance.</p>
            </div>
            <button
              onClick={loadVenues}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-[0_20px_45px_-28px_rgba(15,23,42,0.9)] transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              <ArrowPathIcon className="h-4 w-4" />
              Reload venues
            </button>
          </div>

          {loading ? <p className="mt-6 text-sm text-slate-500">Loading venues from `/venues`...</p> : null}
          {!loading && error ? (
            <div className="mt-6 rounded-[28px] border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-5 text-amber-950">
              <div className="flex items-start gap-3">
                <div className="rounded-2xl bg-amber-100 p-2">
                  <ExclamationTriangleIcon className="h-5 w-5 text-amber-700" />
                </div>
                <div>
                  <p className="font-semibold">Venue data is unavailable</p>
                  <p className="mt-1 text-sm leading-6 text-amber-900/80">{error}</p>
                </div>
              </div>
            </div>
          ) : null}
          {!loading && !error && venues.length === 0 ? <p className="mt-6 text-sm text-slate-500">No venues were returned by the backend.</p> : null}

          {!loading && !error && venues.length > 0 ? (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {venues.map((venue) => (
                <article
                  key={venue.id}
                  className="rounded-[28px] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-5 shadow-[0_16px_50px_-38px_rgba(15,23,42,0.45)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_32px_90px_-40px_rgba(15,23,42,0.35)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-fuchsia-700">Venue</p>
                      <h3 className="mt-3 text-lg font-semibold text-slate-950">{venue.name || 'Unnamed venue'}</h3>
                    </div>
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                      {venue.status || 'available'}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-600">{venue.description || 'No description provided by the API.'}</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-slate-50 px-4 py-4">
                      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                        <MapPinIcon className="h-4 w-4" />
                        Location
                      </p>
                      <p className="mt-3 text-sm font-semibold text-slate-900">{venue.location || venue.city || 'Unknown'}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-950 px-4 py-4 text-white">
                      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                        <UserGroupIcon className="h-4 w-4" />
                        Capacity
                      </p>
                      <p className="mt-3 text-xl font-semibold">{venue.capacity ?? 'N/A'}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </div>

        <aside className="space-y-6">
          <div className="rounded-[32px] border border-slate-200/70 bg-slate-950 p-6 text-white shadow-[0_32px_100px_-48px_rgba(15,23,42,0.95)]">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-fuchsia-200">Venue Health</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight">Design for operational clarity</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">This view keeps the inventory readable on desktop and mobile while preserving the feel of a premium admin surface.</p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
              <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-slate-400">
                <Squares2X2Icon className="h-4 w-4" />
                Dashboard pattern
              </p>
              <p className="mt-2 text-sm font-semibold text-white">Gradient stats, soft cards, and compact metadata blocks keep this page consistent with the full dashboard system.</p>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)]">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">API Source</p>
            <p className="mt-3 text-lg font-semibold text-slate-950">`/api/venues`</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Use this section during planning to ensure event demand is matched to the right room sizes.</p>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default VenuesPage;
