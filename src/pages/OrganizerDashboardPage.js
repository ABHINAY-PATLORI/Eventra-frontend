import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { PencilSquareIcon, TrashIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import { Loader } from '../components/common/Loader';
import Modal from '../components/common/Modal';
import portalService from '../services/portalService';
import { buildEventDescription, extractMetadata } from '../utils/eventPresentation';

const initialForm = {
  name: '',
  description: '',
  date: '',
  venue: '',
  category: 'Workshop',
  eligibility: 'Open to all students',
  maxParticipants: '100',
};

const OrganizerDashboardPage = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const loadEvents = useCallback(async () => {
    try {
      setLoading(true);
      setMessage({ type: '', text: '' });
      const data = await portalService.getOrganizerEvents();
      setEvents(data);
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Unable to load organizer events.' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const stats = useMemo(
    () => ({
      total: events.length,
      pending: events.filter((event) => event.status === 'PENDING').length,
      approved: events.filter((event) => event.status === 'APPROVED').length,
    }),
    [events]
  );

  const openCreateModal = () => {
    setEditingEvent(null);
    setFormData(initialForm);
    setModalOpen(true);
  };

  const openEditModal = (event) => {
    const meta = extractMetadata(event.description);
    setEditingEvent(event);
    setFormData({
      name: event.title || '',
      description: meta.summary === 'No description provided.' ? '' : meta.summary,
      date: event.date || '',
      venue: event.location || '',
      category: meta.category,
      eligibility: meta.eligibility,
      maxParticipants: String(event.capacity || 100),
    });
    setModalOpen(true);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const payload = {
      title: formData.name.trim(),
      description: buildEventDescription(formData),
      date: formData.date,
      time: '10:00',
      location: formData.venue.trim(),
      capacity: Number(formData.maxParticipants) || 100,
      imageUrl: '',
    };

    try {
      setSubmitting(true);
      setMessage({ type: '', text: '' });
      if (editingEvent) {
        await portalService.updateEvent(editingEvent.id, payload);
        setMessage({ type: 'success', text: 'Event updated successfully.' });
      } else {
        await portalService.createEvent(payload);
        setMessage({ type: 'success', text: 'Event submitted for admin approval.' });
      }
      setModalOpen(false);
      setFormData(initialForm);
      await loadEvents();
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Unable to save the event.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      setMessage({ type: '', text: '' });
      await portalService.terminateEvent(id);
      setMessage({ type: 'success', text: 'Event terminated successfully.' });
      await loadEvents();
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Unable to delete the event.' });
    }
  };

  const messageStyles =
    message.type === 'error'
      ? 'border-rose-200 bg-rose-50 text-rose-700'
      : 'border-emerald-200 bg-emerald-50 text-emerald-700';

  return (
    <section className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)]">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-700">Organizer Dashboard</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Create, edit, and manage your event pipeline</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Submit new events for admin approval, refine existing ones, and track registrations from a focused organizer workspace.
          </p>
          <button
            type="button"
            onClick={openCreateModal}
            className="mt-6 inline-flex items-center justify-center rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Create Event
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
          <div className="rounded-[28px] border border-white/70 bg-white/90 p-5 shadow-sm"><p className="text-sm text-slate-500">My Events</p><p className="mt-3 text-4xl font-semibold text-slate-900">{stats.total}</p></div>
          <div className="rounded-[28px] border border-white/70 bg-white/90 p-5 shadow-sm"><p className="text-sm text-slate-500">Pending</p><p className="mt-3 text-4xl font-semibold text-slate-900">{stats.pending}</p></div>
          <div className="rounded-[28px] border border-white/70 bg-white/90 p-5 shadow-sm"><p className="text-sm text-slate-500">Approved</p><p className="mt-3 text-4xl font-semibold text-slate-900">{stats.approved}</p></div>
        </div>
      </div>

      {message.text ? <div className={`rounded-2xl border px-4 py-3 text-sm ${messageStyles}`}>{message.text}</div> : null}

      <div className="rounded-[32px] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-40px_rgba(15,23,42,0.28)]">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">My Events</p>
        <h3 className="mt-2 text-2xl font-semibold text-slate-950">Edit or terminate submitted events</h3>

        {loading ? (
          <div className="mt-8 flex items-center justify-center py-16"><Loader size="lg" /></div>
        ) : events.length === 0 ? (
          <div className="mt-8 rounded-[28px] border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center text-sm text-slate-500">
            You have not created any events yet.
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {events.map((event) => {
              const meta = extractMetadata(event.description);
              return (
                <article key={event.id} className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_16px_50px_-38px_rgba(15,23,42,0.35)]">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h4 className="text-xl font-semibold text-slate-950">{event.title}</h4>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">{event.status}</span>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{meta.summary}</p>
                      <div className="mt-4 grid gap-3 sm:grid-cols-4">
                        <div className="rounded-2xl bg-slate-50 px-4 py-3"><p className="text-xs uppercase tracking-[0.18em] text-slate-500">Date</p><p className="mt-2 font-semibold text-slate-900">{event.date}</p></div>
                        <div className="rounded-2xl bg-slate-50 px-4 py-3"><p className="text-xs uppercase tracking-[0.18em] text-slate-500">Venue</p><p className="mt-2 font-semibold text-slate-900">{event.location}</p></div>
                        <div className="rounded-2xl bg-slate-50 px-4 py-3"><p className="text-xs uppercase tracking-[0.18em] text-slate-500">Category</p><p className="mt-2 font-semibold text-slate-900">{meta.category}</p></div>
                        <div className="rounded-2xl bg-slate-950 px-4 py-3 text-white"><p className="text-xs uppercase tracking-[0.18em] text-slate-400">Registrations</p><p className="mt-2 font-semibold">{event.registeredCount || 0}</p></div>
                      </div>
                      <div className="mt-4 rounded-2xl bg-cyan-50 px-4 py-3 text-sm text-cyan-950">
                        <span className="font-semibold">Eligibility:</span> {meta.eligibility}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button type="button" onClick={() => openEditModal(event)} className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">
                        <PencilSquareIcon className="h-4 w-4" />
                        Edit event
                      </button>
                      <button type="button" onClick={() => handleDelete(event.id)} className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-500">
                        <TrashIcon className="h-4 w-4" />
                        Terminate event
                      </button>
                      <div className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white">
                        <UserGroupIcon className="h-4 w-4" />
                        View registrations: {event.registeredCount || 0}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingEvent ? 'Edit Event' : 'Create Event'}
        footer={null}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" value={formData.name} onChange={handleChange} placeholder="Event name" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100" />
          <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" rows={4} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100" />
          <div className="grid gap-4 sm:grid-cols-2">
            <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100" />
            <input name="venue" value={formData.venue} onChange={handleChange} placeholder="Venue" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100" />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <input name="category" value={formData.category} onChange={handleChange} placeholder="Category" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100" />
            <input name="eligibility" value={formData.eligibility} onChange={handleChange} placeholder="Eligibility" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100" />
            <input type="number" name="maxParticipants" value={formData.maxParticipants} onChange={handleChange} placeholder="Max participants" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-2xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="rounded-2xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60">
              {submitting ? 'Saving...' : editingEvent ? 'Update Event' : 'Submit Event'}
            </button>
          </div>
        </form>
      </Modal>
    </section>
  );
};

export default OrganizerDashboardPage;
