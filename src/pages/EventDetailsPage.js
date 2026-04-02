import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeftIcon, CalendarDaysIcon, ClockIcon, MapPinIcon, TicketIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { Card, CardBody } from '../components/common/Card';
import { PageLoader } from '../components/common/Loader';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { eventService } from '../services/eventService';
import { registrationService } from '../services/registrationService';
import { formatDate, formatTime } from '../utils/helpers';

const EventDetailsPage = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { success, error } = useToast();
  const [event, setEvent] = useState(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  const loadPage = useCallback(async () => {
    try {
      setLoading(true);
      const [eventData, registrations] = await Promise.all([
        eventService.getById(eventId),
        user?.role === 'student' ? registrationService.getMyEvents() : Promise.resolve([]),
      ]);
      setEvent(eventData);
      setIsRegistered(registrations.some((item) => item.eventId === Number(eventId)));
    } catch (err) {
      error(err.message || 'Unable to load event details');
      navigate('/');
    } finally {
      setLoading(false);
    }
  }, [error, eventId, navigate, user]);

  useEffect(() => {
    loadPage();
  }, [loadPage]);

  const handleRegistration = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setProcessing(true);
      if (isRegistered) {
        await registrationService.unregister(eventId);
        success('Registration cancelled.');
      } else {
        await registrationService.register(eventId);
        success('You are registered for this event.');
      }
      await loadPage();
    } catch (err) {
      error(err.message || 'Action failed');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <PageLoader />;
  if (!event) return null;

  return (
    <div className="space-y-6">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900">
        <ArrowLeftIcon className="h-4 w-4" />
        Back to events
      </Link>

      <div className="overflow-hidden rounded-[36px] bg-white shadow-[0_20px_60px_-40px_rgba(15,23,42,0.45)]">
        <div className="relative h-[320px] overflow-hidden bg-slate-200 sm:h-[420px]">
          {event.image ? <img src={event.image} alt={event.title} className="h-full w-full object-cover" /> : <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-900 via-slate-700 to-slate-500"><CalendarDaysIcon className="h-20 w-20 text-white/50" /></div>}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 text-white">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant={event.status === 'approved' ? 'success' : event.status === 'pending' ? 'warning' : 'danger'}>{event.status}</Badge>
              <Badge variant={event.remainingSeats > 0 ? 'info' : 'danger'}>{event.remainingSeats > 0 ? `${event.remainingSeats} seats left` : 'Sold out'}</Badge>
            </div>
            <h1 className="mt-5 text-4xl font-semibold sm:text-5xl">{event.title}</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-200">{event.description}</p>
          </div>
        </div>

        <div className="grid gap-6 p-6 lg:grid-cols-[1.05fr_0.95fr] lg:p-8">
          <div className="space-y-6">
            <Card>
              <CardBody className="grid gap-5 md:grid-cols-2">
                <div className="flex items-start gap-3"><CalendarDaysIcon className="mt-1 h-5 w-5 text-slate-400" /><div><p className="text-sm text-slate-500">Date</p><p className="font-semibold text-slate-900">{formatDate(event.date)}</p></div></div>
                <div className="flex items-start gap-3"><ClockIcon className="mt-1 h-5 w-5 text-slate-400" /><div><p className="text-sm text-slate-500">Time</p><p className="font-semibold text-slate-900">{formatTime(event.time)}</p></div></div>
                <div className="flex items-start gap-3"><MapPinIcon className="mt-1 h-5 w-5 text-slate-400" /><div><p className="text-sm text-slate-500">Location</p><p className="font-semibold text-slate-900">{event.location}</p></div></div>
                <div className="flex items-start gap-3"><TicketIcon className="mt-1 h-5 w-5 text-slate-400" /><div><p className="text-sm text-slate-500">Capacity</p><p className="font-semibold text-slate-900">{event.remainingSeats} of {event.capacity} seats available</p></div></div>
              </CardBody>
            </Card>

            <Card>
              <CardBody>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Overview</p>
                <p className="mt-4 text-base leading-8 text-slate-600">{event.description}</p>
              </CardBody>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="bg-slate-950 text-white">
              <CardBody>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">Registration</p>
                <p className="mt-4 text-4xl font-semibold">{event.participants}</p>
                <p className="mt-2 text-slate-300">participants already joined this event.</p>
                <div className="mt-6">
                  {user?.role === 'organizer' ? (
                    <Button fullWidth variant="secondary" onClick={() => navigate(`/organizer-dashboard?edit=${event.id}`)}>Edit event</Button>
                  ) : (
                    <Button fullWidth variant={isRegistered ? 'danger' : 'primary'} disabled={processing || (!isRegistered && event.remainingSeats <= 0)} onClick={handleRegistration}>
                      {processing ? 'Processing...' : isRegistered ? 'Unregister' : event.remainingSeats <= 0 ? 'No seats left' : 'Register now'}
                    </Button>
                  )}
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardBody>
                <div className="flex items-center gap-3">
                  <UserGroupIcon className="h-5 w-5 text-slate-400" />
                  <div>
                    <p className="text-sm text-slate-500">Organizer</p>
                    <p className="font-semibold text-slate-900">{event.organizer?.name || 'Campus organizer'}</p>
                    <p className="text-sm text-slate-500">{event.organizer?.email}</p>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetailsPage;
