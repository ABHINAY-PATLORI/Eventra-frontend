import api from './api';

const normalizeRegisteredEvents = (data) => {
  if (!Array.isArray(data)) return [];

  return data.map((item) => {
    if (item.eventId && !item.title) {
      return item;
    }

    return {
      ...item,
      eventId: item.eventId || item.id,
    };
  });
};

export const registrationService = {
  async register(eventId) {
    const response = await api.post(`/registrations/${eventId}`);
    return response.data;
  },

  async unregister(eventId) {
    const response = await api.delete(`/registrations/${eventId}`);
    return response.data;
  },

  async getMyEvents() {
    const response = await api.get('/registrations/my-events');
    return normalizeRegisteredEvents(response.data);
  },
};

export default registrationService;
