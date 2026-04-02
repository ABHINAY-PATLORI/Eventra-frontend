import api from './api';

const normalizeEvent = (event = {}) => {
  const participants = Array.isArray(event.participants)
    ? event.participants.length
    : event.participantsCount ?? event.registrationCount ?? event.participants ?? 0;

  const remainingSeats =
    event.remainingSeats ??
    event.availableSeats ??
    Math.max((event.capacity ?? 0) - participants, 0);

  return {
    ...event,
    participants,
    remainingSeats,
  };
};

export const eventService = {
  async getAll() {
    const response = await api.get('/events');
    const data = Array.isArray(response.data) ? response.data : response.data?.content || [];
    return data.map(normalizeEvent);
  },

  async getById(id) {
    const response = await api.get(`/events/${id}`);
    return normalizeEvent(response.data);
  },

  async create(payload) {
    const response = await api.post('/events', payload);
    return normalizeEvent(response.data);
  },

  async update(id, payload) {
    const response = await api.put(`/events/${id}`, payload);
    return normalizeEvent(response.data);
  },

  async remove(id) {
    const response = await api.delete(`/events/${id}`);
    return response.data;
  },
};

export default eventService;
