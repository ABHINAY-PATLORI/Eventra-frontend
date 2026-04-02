import React, { useMemo, useState } from 'react';
import {
  ArrowsUpDownIcon,
  CalendarDaysIcon,
  MapPinIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import { Loader } from './common/Loader';
import { EventItem } from '../types';

type SortKey = 'name' | 'date' | 'venue' | 'status';

interface EventTableProps {
  events: EventItem[];
  loading?: boolean;
}

const formatDate = (value?: string) => {
  if (!value) return 'TBD';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString();
};

const getEventName = (item: EventItem) => item.title || item.name || 'Untitled event';
const getVenueName = (item: EventItem) => item.venue || item.location || 'TBD';
const getStatus = (item: EventItem) => item.status || 'planned';

const statusTone = (status: string) => {
  const normalized = status.toLowerCase();

  if (normalized === 'approved' || normalized === 'active' || normalized === 'confirmed') {
    return 'bg-emerald-50 text-emerald-700 ring-emerald-100';
  }

  if (normalized === 'cancelled' || normalized === 'rejected') {
    return 'bg-rose-50 text-rose-700 ring-rose-100';
  }

  return 'bg-amber-50 text-amber-700 ring-amber-100';
};

const compareValues = (a: EventItem, b: EventItem, key: SortKey) => {
  if (key === 'date') {
    const left = a.date ? new Date(a.date).getTime() : Number.MAX_SAFE_INTEGER;
    const right = b.date ? new Date(b.date).getTime() : Number.MAX_SAFE_INTEGER;
    return left - right;
  }

  const left = key === 'name' ? getEventName(a) : key === 'venue' ? getVenueName(a) : getStatus(a);
  const right = key === 'name' ? getEventName(b) : key === 'venue' ? getVenueName(b) : getStatus(b);
  return left.localeCompare(right);
};

const EventTable = ({ events, loading = false }: EventTableProps) => {
  const [sortKey, setSortKey] = useState('date' as SortKey);
  const [sortDirection, setSortDirection] = useState('asc' as 'asc' | 'desc');

  const sortedEvents = useMemo(() => {
    const items = [...events].sort((a, b) => compareValues(a, b, sortKey));
    return sortDirection === 'asc' ? items : items.reverse();
  }, [events, sortDirection, sortKey]);

  const handleSort = (nextKey: SortKey) => {
    if (sortKey === nextKey) {
      setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'));
      return;
    }

    setSortKey(nextKey);
    setSortDirection('asc');
  };

  const sortLabel = (key: SortKey, label: string) => (
    <button
      type="button"
      onClick={() => handleSort(key)}
      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 transition hover:text-slate-900"
    >
      <span>{label}</span>
      <ArrowsUpDownIcon className="h-4 w-4" />
    </button>
  );

  if (loading) {
    return (
      <div className="mt-6 rounded-[28px] border border-slate-200 bg-white px-6 py-14 shadow-[0_16px_50px_-38px_rgba(15,23,42,0.35)]">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <Loader size="lg" />
          <div>
            <p className="text-base font-semibold text-slate-900">Loading events</p>
            <p className="mt-1 text-sm text-slate-500">Fetching the latest schedule from the API.</p>
          </div>
        </div>
      </div>
    );
  }

  if (!events.length) {
    return (
      <div className="mt-6 rounded-[28px] border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
        <div className="mx-auto flex max-w-md flex-col items-center gap-4">
          <div className="rounded-3xl bg-white p-4 shadow-sm">
            <SparklesIcon className="h-8 w-8 text-cyan-600" />
          </div>
          <div>
            <p className="text-lg font-semibold text-slate-900">No events found</p>
            <p className="mt-2 text-sm leading-6 text-slate-500">When events are available, they will appear here in a clean, sortable table.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_16px_50px_-38px_rgba(15,23,42,0.35)]">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50/90">
            <tr>
              <th className="px-6 py-4 text-left">{sortLabel('name', 'Event')}</th>
              <th className="px-6 py-4 text-left">{sortLabel('date', 'Date')}</th>
              <th className="px-6 py-4 text-left">{sortLabel('venue', 'Venue')}</th>
              <th className="px-6 py-4 text-left">{sortLabel('status', 'Status')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sortedEvents.map((item) => (
              <tr key={item.id} className="group transition-colors hover:bg-cyan-50/60">
                <td className="px-6 py-4">
                  <div className="min-w-[220px]">
                    <p className="font-semibold text-slate-950 transition group-hover:text-cyan-700">{getEventName(item)}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.description || 'No description provided.'}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="inline-flex items-center gap-2 text-sm text-slate-700">
                    <CalendarDaysIcon className="h-4 w-4 text-slate-400" />
                    <span>{formatDate(item.date)}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="inline-flex items-center gap-2 text-sm text-slate-700">
                    <MapPinIcon className="h-4 w-4 text-slate-400" />
                    <span>{getVenueName(item)}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ring-1 ${statusTone(getStatus(item))}`}>
                    {getStatus(item)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EventTable;
