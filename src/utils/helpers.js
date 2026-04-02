import { LOCAL_STORAGE_KEYS, ROUTES, USER_ROLES } from './constants';

export const classNames = (...classes) => classes.filter(Boolean).join(' ');

export const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

export const formatDateTime = (dateString, timeString) => {
  const value = timeString ? `${dateString}T${timeString}` : dateString;
  return new Date(value).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
};

export const formatTime = (timeString) => {
  if (!timeString) return 'TBA';
  const [hours, minutes] = timeString.split(':');
  const date = new Date();
  date.setHours(Number(hours), Number(minutes), 0, 0);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
};

export const truncateText = (text = '', length = 120) => (text.length > length ? `${text.slice(0, length)}...` : text);
export const getTimeUntilEvent = (dateString) => {
  const diff = new Date(dateString).getTime() - Date.now();
  if (diff <= 0) return 'Already started';
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days > 0) return `${days} day${days > 1 ? 's' : ''} away`;
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} away`;
  const minutes = Math.floor(diff / (1000 * 60));
  return `${minutes} minute${minutes !== 1 ? 's' : ''} away`;
};

export const getInitials = (name = '') =>
  name.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0].toUpperCase()).join('');

export const getStoredAuth = () => {
  try {
    const token = localStorage.getItem(LOCAL_STORAGE_KEYS.AUTH_TOKEN);
    const user = localStorage.getItem(LOCAL_STORAGE_KEYS.USER_DATA);
    return { token, user: user ? JSON.parse(user) : null };
  } catch {
    return { token: null, user: null };
  }
};

export const persistAuth = (token, user) => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.AUTH_TOKEN, token);
  localStorage.setItem(LOCAL_STORAGE_KEYS.USER_DATA, JSON.stringify(user));
};

export const clearStoredAuth = () => {
  localStorage.removeItem(LOCAL_STORAGE_KEYS.AUTH_TOKEN);
  localStorage.removeItem(LOCAL_STORAGE_KEYS.USER_DATA);
};

export const getDefaultRedirectForRole = (role) => {
  switch (role) {
    case USER_ROLES.STUDENT:
      return ROUTES.STUDENT_DASHBOARD;
    case USER_ROLES.ORGANIZER:
      return ROUTES.ORGANIZER_DASHBOARD;
    case USER_ROLES.ADMIN:
      return ROUTES.ADMIN_DASHBOARD;
    default:
      return ROUTES.HOME;
  }
};
