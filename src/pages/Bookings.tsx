import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowPathIcon,
  CheckBadgeIcon,
  ExclamationTriangleIcon,
  TicketIcon,
  UserCircleIcon,
  UsersIcon,
} from '@heroicons/react/24/outline';
import { fetchCollection } from '../services/api';
import { BookingItem } from '../types';

const formatTimestamp = (value?: string) => {
  if (!value) return 'Unknown';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
};

const bookingCards = [
  {
    key: 'bookings',
    label: 'Bookings',
    accent: 'from-cyan-500 via-sky-500 to-blue-600',
    glow: 'shadow-[0_28px_70px_-34px_rgba(14,165,233,0.95)]',
    icon: TicketIcon,
  },
  {
    key: 'seats',
    label: 'Reserved Seats',
    accent: 'from-fuchsia-500 via-violet-500 to-indigo-600',
    glow: 'shadow-[0_28px_70px_-34px_rgba(139,92,246,0.95)]',
    icon: UsersIcon,
  },
  {
    key: 'confirmed',
    label: 'Confirmed',
    accent: 'from-emerald-500 via-teal-500 to-cyan-500',
    glow: 'shadow-[0_28px_70px_-34px_rgba(16,185,129,0.95)]',
    icon: CheckBadgeIcon,
  },
] as const;

const BookingsPage = () => {
  const [bookings, setBookings] = useState([] as BookingItem[]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const data = (await fetchCollection(['/bookings', '/registrations'], 'Bookings')) as BookingItem[];
      setBookings(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load bookings.');
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const totalSeats = useMemo(() => bookings.reduce((sum, booking) => sum + Number(booking.seatCount || booking.quantity || 1), 0), [bookings]);
  const confirmedBookings = useMemo(
    () => bookings.filter((booking) => (booking.status || '').toLowerCase() === 'confirmed').length,
    [bookings]
  );

  const stats = {
    bookings: bookings.length,
    seats: totalSeats,
    confirmed: confirmedBookings,
  };

  return (
    <section className="space-y-8">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {bookingCards.map((card) => (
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

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.8fr)_minmax(280px,0.8fr)]">
        <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)] backdrop-blur">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-700">Bookings Feed</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">Recent bookings</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Review reservations, booking status, and timestamps from a cleaner admin table designed for daily operations.</p>
            </div>
            <button
              onClick={loadBookings}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white shadow-[0_20px_45px_-28px_rgba(15,23,42,0.9)] transition hover:-translate-y-0.5 hover:bg-slate-800"
            >
              <ArrowPathIcon className="h-4 w-4" />
              Reload bookings
            </button>
          </div>

          {loading ? <p className="mt-6 text-sm text-slate-500">Loading bookings from `/bookings`...</p> : null}
          {!loading && error ? (
            <div className="mt-6 rounded-[28px] border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-5 text-amber-950">
              <div className="flex items-start gap-3">
                <div className="rounded-2xl bg-amber-100 p-2">
                  <ExclamationTriangleIcon className="h-5 w-5 text-amber-700" />
                </div>
                <div>
                  <p className="font-semibold">Booking data is unavailable</p>
                  <p className="mt-1 text-sm leading-6 text-amber-900/80">{error}</p>
                </div>
              </div>
            </div>
          ) : null}
          {!loading && !error && bookings.length === 0 ? <p className="mt-6 text-sm text-slate-500">No bookings were returned by the backend.</p> : null}

          {!loading && !error && bookings.length > 0 ? (
            <div className="mt-6 overflow-hidden rounded-[28px] border border-slate-200 bg-white">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr className="text-left text-sm text-slate-500">
                      <th className="px-5 py-4 font-medium">Attendee</th>
                      <th className="px-5 py-4 font-medium">Event</th>
                      <th className="px-5 py-4 font-medium">Venue</th>
                      <th className="px-5 py-4 font-medium">Seats</th>
                      <th className="px-5 py-4 font-medium">Status</th>
                      <th className="px-5 py-4 font-medium">Created</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {bookings.map((booking) => (
                      <tr key={booking.id} className="text-sm text-slate-700">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="rounded-2xl bg-cyan-50 p-2 text-cyan-700">
                              <UserCircleIcon className="h-5 w-5" />
                            </div>
                            <span className="font-semibold text-slate-950">{booking.attendeeName || booking.customerName || 'Unknown attendee'}</span>
                          </div>
                        </td>
                        <td className="px-5 py-4 font-medium">{booking.eventName || booking.eventTitle || 'Unknown event'}</td>
                        <td className="px-5 py-4">{booking.venueName || 'N/A'}</td>
                        <td className="px-5 py-4">{booking.seatCount || booking.quantity || 1}</td>
                        <td className="px-5 py-4">
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                            {booking.status || 'Pending'}
                          </span>
                        </td>
                        <td className="px-5 py-4">{formatTimestamp(booking.createdAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}
        </div>

        <aside className="space-y-6">
          <div className="rounded-[32px] border border-slate-200/70 bg-slate-950 p-6 text-white shadow-[0_32px_100px_-48px_rgba(15,23,42,0.95)]">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">Operations View</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight">Keep reservation activity readable</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">The table layout is tuned for quick scanning, while the stat cards keep booking momentum and demand visible at the top.</p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Ideal workflow</p>
              <p className="mt-2 text-sm font-semibold text-white">Use this view during check-ins or planning meetings to compare confirmed reservations and seat pressure.</p>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)]">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">API Source</p>
            <p className="mt-3 text-lg font-semibold text-slate-950">`/api/bookings` or `/api/registrations`</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Fallback route support is preserved while the page adopts the new admin dashboard styling.</p>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default BookingsPage;
