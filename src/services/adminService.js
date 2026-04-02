import api from './api';

export const adminService = {
  async getUsers() {
    const response = await api.get('/admin/users');
    return Array.isArray(response.data) ? response.data : response.data?.content || [];
  },

  async approveEvent(id) {
    const response = await api.put(`/admin/events/${id}/approve`);
    return response.data;
  },

  async deleteUser(id) {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },
};

export default adminService;
