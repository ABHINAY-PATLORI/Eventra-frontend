import React from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDaysIcon,
  MapPinIcon,
  PencilSquareIcon,
  TicketIcon,
  TrashIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import Button from './common/Button';
import Badge from './common/Badge';
import { Card, CardBody, CardFooter } from './common/Card';
import { formatDate, formatTime, getTimeUntilEvent, truncateText } from '../utils/helpers';

export const EventCard = ({
  event,
  isRegistered,
  onRegister,
  onUnregister,
  onEdit,
  onDelete,
  isOrganizer = false,
  showActions = true,
}) => {
  const full = event.remainingSeats <= 0;

  return (
    <Card className="group overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_-36px_rgba(15,23,42,0.55)]">
      <div className="relative h-52 overflow-hidden bg-slate-200">
        {event.image ? (
          <img src={event.image} alt={event.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-900 via-slate-700 to-slate-500">
            <CalendarDaysIcon className="h-16 w-16 text-white/50" />
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-slate-950/70 to-transparent px-5 py-4">
          <Badge variant={event.status === 'approved' ? 'success' : event.status === 'pending' ? 'warning' : 'danger'}>
            {event.status || 'draft'}
          </Badge>
          <span className="text-sm font-medium text-white">{getTimeUntilEvent(event.date)}</span>
        </div>
      </div>

      <CardBody className="space-y-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{event.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{truncateText(event.description, 112)}</p>
        </div>

        <div className="grid grid-cols-1 gap-3 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <CalendarDaysIcon className="h-4 w-4 text-slate-400" />
            <span>{formatDate(event.date)} at {formatTime(event.time)}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPinIcon className="h-4 w-4 text-slate-400" />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <UserGroupIcon className="h-4 w-4 text-slate-400" />
            <span>{event.participants || 0} registered</span>
          </div>
          <div className="flex items-center gap-2">
            <TicketIcon className="h-4 w-4 text-slate-400" />
            <span>{event.remainingSeats} seats remaining</span>
          </div>
        </div>
      </CardBody>

      <CardFooter className="flex flex-wrap gap-3">
        <Link to={`/event/${event.id}`} className="flex-1 min-w-[120px]">
          <Button fullWidth variant="secondary">View details</Button>
        </Link>

        {showActions && !isOrganizer ? (
          isRegistered ? (
            <Button onClick={() => onUnregister?.(event.id)} variant="danger" className="flex-1 min-w-[120px]">
              Cancel
            </Button>
          ) : (
            <Button onClick={() => onRegister?.(event.id)} disabled={full} className="flex-1 min-w-[120px]">
              {full ? 'Sold out' : 'Register'}
            </Button>
          )
        ) : null}

        {isOrganizer && showActions ? (
          <>
            <Button onClick={() => onEdit?.(event.id)} variant="secondary">
              <PencilSquareIcon className="h-4 w-4" />
              Edit
            </Button>
            <Button onClick={() => onDelete?.(event.id)} variant="danger">
              <TrashIcon className="h-4 w-4" />
              Delete
            </Button>
          </>
        ) : null}
      </CardFooter>
    </Card>
  );
};

export default EventCard;
