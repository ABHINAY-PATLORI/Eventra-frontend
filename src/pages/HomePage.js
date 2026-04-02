import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarDaysIcon, FunnelIcon, MapPinIcon, SparklesIcon } from '@heroicons/react/24/outline';
import EventCard from '../components/EventCard';
import Button from '../components/common/Button';
import { Input } from '../components/common/Input';
import { SkeletonLoader } from '../components/common/Loader';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { eventService } from '../services/eventService';
import { registrationService } from '../services/registrationService';

const HomePage = () => {
  const { user } = useAuth();
  const { success, error } = useToast();
  const [events, setEvents] = useState([]);
  const [registeredIds, setRegisteredIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ location: '', date: '' });

  const loadEvents = useCallback(async () => {
    try {
      setLoading(true);
      setEvents(await eventService.getAll());
    } catch (err) {
      error(err.message || 'Failed to load events');
    } finally {
      setLoading(false);
    }
  }, [error]);

  const loadRegistrations = useCallback(async () => {
    if (user?.role !== 'student') return;
    try {
      const data = await registrationService.getMyEvents();
      setRegisteredIds(data.map((item) => item.eventId));
    } catch {
      setRegisteredIds([]);
    }
  }, [user]);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  useEffect(() => {
    loadRegistrations();
  }, [loadRegistrations]);

  const filteredEvents = useMemo(
    () =>
      events.filter((event) => {
        const matchesSearch = !search || event.title.toLowerCase().includes(search.toLowerCase()) || event.description.toLowerCase().includes(search.toLowerCase());
        const matchesLocation = !filters.location || event.location.toLowerCase().includes(filters.location.toLowerCase());
        const matchesDate = !filters.date || event.date === filters.date;
        return matchesSearch && matchesLocation && matchesDate;
      }),
    [events, filters.date, filters.location, search]
  );

  const handleRegister = async (eventId) => {
    try {
      await registrationService.register(eventId);
      success('Registration confirmed.');
      await Promise.all([loadEvents(), loadRegistrations()]);
    } catch (err) {
      error(err.message || 'Registration failed');
    }
  };

  const handleUnregister = async (eventId) => {
    try {
      await registrationService.unregister(eventId);
      success('Registration cancelled.');
      await Promise.all([loadEvents(), loadRegistrations()]);
    } catch (err) {
      error(err.message || 'Unable to cancel registration');
    }
  };

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-[36px] bg-[linear-gradient(135deg,#0f172a_0%,#1e293b_40%,#334155_100%)] px-6 py-8 text-white shadow-2xl sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm backdrop-blur">
              <SparklesIcon className="h-4 w-4" />
              Built for modern campus operations
            </div>
            <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">Discover, manage, and scale college events with a product-grade frontend.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">Browse upcoming events, track seat availability, and move from discovery to registration in one clean workflow.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur"><p className="text-sm uppercase tracking-[0.18em] text-slate-300">Active events</p><p className="mt-3 text-4xl font-semibold">{events.length}</p></div>
            <div className="rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur"><p className="text-sm uppercase tracking-[0.18em] text-slate-300">My registrations</p><p className="mt-3 text-4xl font-semibold">{registeredIds.length}</p></div>
            <div className="rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur sm:col-span-2"><p className="text-sm uppercase tracking-[0.18em] text-slate-300">Experience</p><p className="mt-3 text-base text-slate-100">Responsive grid layout, hover animation, role-based actions, and fast filters designed to feel like a real SaaS dashboard.</p></div>
          </div>
        </div>
      </section>

      <section className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.45)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Event discovery</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">Browse all approved events</h2>
          </div>
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative min-w-[260px]">
              <CalendarDaysIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by title or keyword" className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-100" />
            </div>
            <Button variant="secondary" onClick={() => setShowFilters((prev) => !prev)}>
              <FunnelIcon className="h-4 w-4" />
              Filters
            </Button>
          </div>
        </div>

        {showFilters ? (
          <div className="mt-5 grid gap-4 rounded-[28px] bg-slate-50 p-5 md:grid-cols-3">
            <Input label="Location" value={filters.location} onChange={(event) => setFilters((prev) => ({ ...prev, location: event.target.value }))} placeholder="Filter by venue" />
            <Input label="Date" type="date" value={filters.date} onChange={(event) => setFilters((prev) => ({ ...prev, date: event.target.value }))} />
            <div className="flex items-end">
              <Button variant="soft" fullWidth onClick={() => setFilters({ location: '', date: '' })}>Clear filters</Button>
            </div>
          </div>
        ) : null}
      </section>

      {loading ? (
        <SkeletonLoader count={6} className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3" />
      ) : filteredEvents.length === 0 ? (
        <div className="rounded-[32px] border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <MapPinIcon className="mx-auto h-12 w-12 text-slate-300" />
          <h3 className="mt-4 text-xl font-semibold text-slate-900">No events match these filters</h3>
          <p className="mt-2 text-slate-500">Try a broader search or clear the current filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} isRegistered={registeredIds.includes(event.id)} onRegister={handleRegister} onUnregister={handleUnregister} showActions={user?.role !== 'organizer'} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
