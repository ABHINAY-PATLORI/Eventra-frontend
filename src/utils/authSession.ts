import { LOCAL_STORAGE_KEYS } from './constants';

export const getStoredToken = () => localStorage.getItem(LOCAL_STORAGE_KEYS.AUTH_TOKEN) || '';

export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.USER_DATA);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const persistSession = (token: string, user: any) => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.AUTH_TOKEN, token);
  localStorage.setItem(LOCAL_STORAGE_KEYS.USER_DATA, JSON.stringify(user));
};

export const clearSession = () => {
  localStorage.removeItem(LOCAL_STORAGE_KEYS.AUTH_TOKEN);
  localStorage.removeItem(LOCAL_STORAGE_KEYS.USER_DATA);
};

export const getRoleRoute = (role?: string) => {
  switch ((role || '').toLowerCase()) {
    case 'organizer':
      return '/organizer';
    case 'admin':
      return '/admin';
    case 'student':
    default:
      return '/student';
  }
};

export const isRoleAllowed = (role: string, allowedRoles?: string[]) => {
  if (!allowedRoles || allowedRoles.length === 0) return true;
  return allowedRoles.map((item) => item.toLowerCase()).includes((role || '').toLowerCase());
};
