export const USER_ROLES = {
  STUDENT: 'student',
  ORGANIZER: 'organizer',
  ADMIN: 'admin',
};

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  VERIFY_OTP: '/verify-otp',
  EVENT_DETAILS: '/event/:eventId',
  STUDENT_DASHBOARD: '/student-dashboard',
  ORGANIZER_DASHBOARD: '/organizer-dashboard',
  ADMIN_DASHBOARD: '/admin-dashboard',
};

export const LOCAL_STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_DATA: 'user',
  PENDING_OTP_EMAIL: 'pendingOtpEmail',
};
