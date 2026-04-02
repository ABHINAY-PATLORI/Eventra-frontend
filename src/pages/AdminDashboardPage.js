import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { Loader } from '../components/common/Loader';
import portalService from '../services/portalService';
import { extractMetadata } from '../utils/eventPresentation';

const AdminDashboardPage = () => {
  const [pendingEvents, setPendingEvents] = useState([]);
  const [approvedEvents, setApprovedEvents] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setMessage({ type: '', text: '' });
      const [pending, approved, allUsers] = await Promise.all([
        portalService.getPendingEvents(),
        portalService.getApprovedEvents(),
        portalService.getUsers(),
      ]);
      setPendingEvents(pending);
      setApprovedEvents(approved);
      setUsers(allUsers);
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Unable to load the admin panel.' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const stats = useMemo(
    () => ({
      totalEvents: approvedEvents.length + pendingEvents.length,
      totalUsers: users.length,
      pending: pendingEvents.length,
    }),
    [approvedEvents.length, pendingEvents.length, users.length]
  );

  const handleApprove = async (id) => {
    try {
      setActionId(id);
      await portalService.approveEvent(id);
      setMessage({ type: 'success', text: 'Event approved successfully.' });
      await loadDashboard();
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Unable to approve the event.' });
    } finally {
      setActionId(null);
    }
  };

  const handleReject = async (id) => {
    try {
      setActionId(id);
      await portalService.rejectEvent(id);
      setMessage({ type: 'success', text: 'Event rejected successfully.' });
      await loadDashboard();
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Unable to reject the event.' });
    } finally {
      setActionId(null);
    }
  };

  const messageStyles =
    message.type === 'error'
      ? 'border-rose-200 bg-rose-50 text-rose-700'
      : 'border-emerald-200 bg-emerald-50 text-emerald-700';

  return (
    <section className="space-y-8">
      <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)] backdrop-blur sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-700">Admin Panel</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Moderate event submissions and monitor platform health</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
          Review pending events, approve or reject submissions, and keep an eye on total users and overall event volume.
        </p>
      </div>

      {message.text ? <div className={`rounded-2xl border px-4 py-3 text-sm ${messageStyles}`}>{message.text}</div> : null}

      <div className="grid gap-5 md:grid-cols-3">
        <div className="rounded-[28px] border border-white/70 bg-white/90 p-5 shadow-sm"><p className="text-sm text-slate-500">Total Events</p><p className="mt-3 text-4xl font-semibold text-slate-900">{stats.totalEvents}</p></div>
        <div className="rounded-[28px] border border-white/70 bg-white/90 p-5 shadow-sm"><p className="text-sm text-slate-500">Total Users</p><p className="mt-3 text-4xl font-semibold text-slate-900">{stats.totalUsers}</p></div>
        <div className="rounded-[28px] border border-white/70 bg-white/90 p-5 shadow-sm"><p className="text-sm text-slate-500">Pending Events</p><p className="mt-3 text-4xl font-semibold text-slate-900">{stats.pending}</p></div>
      </div>

      <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)]">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">Pending Events</p>
        <h3 className="mt-2 text-2xl font-semibold text-slate-950">Approve or reject submitted events</h3>

        {loading ? (
          <div className="mt-8 flex items-center justify-center py-16"><Loader size="lg" /></div>
        ) : pendingEvents.length === 0 ? (
          <div className="mt-8 rounded-[28px] border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center text-sm text-slate-500">
            There are no pending events waiting for review.
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {pendingEvents.map((event) => {
              const meta = extractMetadata(event.description);
              return (
                <article key={event.id} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_16px_50px_-38px_rgba(15,23,42,0.35)]">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="text-xl font-semibold text-slate-950">{event.title}</h4>
                        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">Pending</span>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{meta.summary}</p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-4">
                        <div className="rounded-2xl bg-slate-50 px-4 py-3"><p className="text-xs uppercase tracking-[0.18em] text-slate-500">Date</p><p className="mt-2 font-semibold text-slate-900">{event.date}</p></div>
                        <div className="rounded-2xl bg-slate-50 px-4 py-3"><p className="text-xs uppercase tracking-[0.18em] text-slate-500">Venue</p><p className="mt-2 font-semibold text-slate-900">{event.location}</p></div>
                        <div className="rounded-2xl bg-slate-50 px-4 py-3"><p className="text-xs uppercase tracking-[0.18em] text-slate-500">Category</p><p className="mt-2 font-semibold text-slate-900">{meta.category}</p></div>
                        <div className="rounded-2xl bg-slate-950 px-4 py-3 text-white"><p className="text-xs uppercase tracking-[0.18em] text-slate-400">Eligibility</p><p className="mt-2 font-semibold">{meta.eligibility}</p></div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button type="button" onClick={() => handleApprove(event.id)} disabled={actionId === event.id} className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-60">
                        <CheckIcon className="h-4 w-4" />
                        Approve
                      </button>
                      <button type="button" onClick={() => handleReject(event.id)} disabled={actionId === event.id} className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-500 disabled:opacity-60">
                        <XMarkIcon className="h-4 w-4" />
                        Reject
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminDashboardPage;
