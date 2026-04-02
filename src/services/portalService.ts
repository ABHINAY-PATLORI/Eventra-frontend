import api from './api';

const extractPayload = (response: any) => response?.data?.data ?? response?.data ?? {};

const extractList = (response: any) => {
  const payload = extractPayload(response);
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.content)) return payload.content;
  if (Array.isArray(payload?.items)) return payload.items;
  return [];
};

const apiMessage = (error: any, fallbackMessage: string) => {
  const message =
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    fallbackMessage;

  return new Error(message);
};

export const portalService = {
  async getApprovedEvents() {
    try {
      const response = await api.get('/events');
      return extractList(response);
    } catch (error) {
      throw apiMessage(error, 'Unable to load approved events.');
    }
  },

  async participate(eventId: number | string) {
    try {
      const response = await api.post(`/registrations/${eventId}`);
      return extractPayload(response);
    } catch (error) {
      throw apiMessage(error, 'Unable to participate in this event.');
    }
  },

  async getStudentHistory() {
    try {
      const response = await api.get('/registrations/my-events');
      return extractList(response);
    } catch (error) {
      throw apiMessage(error, 'Unable to load your participation history.');
    }
  },

  async getOrganizerEvents() {
    try {
      const response = await api.get('/events/my-events');
      return extractList(response);
    } catch (error) {
      throw apiMessage(error, 'Unable to load organizer events.');
    }
  },

  async createEvent(payload: any) {
    try {
      const response = await api.post('/events', payload);
      return extractPayload(response);
    } catch (error) {
      throw apiMessage(error, 'Unable to submit the event.');
    }
  },

  async updateEvent(id: number | string, payload: any) {
    try {
      const response = await api.put(`/events/${id}`, payload);
      return extractPayload(response);
    } catch (error) {
      throw apiMessage(error, 'Unable to update the event.');
    }
  },

  async terminateEvent(id: number | string) {
    try {
      const response = await api.delete(`/events/${id}`);
      return extractPayload(response);
    } catch (error) {
      throw apiMessage(error, 'Unable to terminate the event.');
    }
  },

  async getPendingEvents() {
    try {
      const response = await api.get('/admin/events/pending');
      return extractList(response);
    } catch (error) {
      throw apiMessage(error, 'Unable to load pending events.');
    }
  },

  async getUsers() {
    try {
      const response = await api.get('/admin/users');
      return extractList(response);
    } catch (error) {
      throw apiMessage(error, 'Unable to load users.');
    }
  },

  async approveEvent(id: number | string) {
    try {
      const response = await api.put(`/admin/events/${id}/approve`);
      return extractPayload(response);
    } catch (error) {
      throw apiMessage(error, 'Unable to approve the event.');
    }
  },

  async rejectEvent(id: number | string) {
    try {
      const response = await api.put(`/admin/events/${id}/reject`);
      return extractPayload(response);
    } catch (error) {
      throw apiMessage(error, 'Unable to reject the event.');
    }
  },
};

export default portalService;
