import axios from 'axios';

const API = 'http://localhost:5000';

const toApiError = (error, fallbackMessage) => {
  if (axios.isAxiosError(error) && !error.response) {
    return new Error(`Network error. Unable to reach ${API}.`);
  }

  const message =
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    fallbackMessage;

  return new Error(message);
};

const decodeJwtPayload = (token) => {
  try {
    const payload = token.split('.')[1];
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = JSON.parse(window.atob(normalized));
    return decoded;
  } catch {
    return {};
  }
};

const normalizeUser = (data = {}, token) => {
  const payload = token ? decodeJwtPayload(token) : {};
  const explicitUser = data.user || data.data?.user || data.profile;

  if (explicitUser) {
    return explicitUser;
  }

  return {
    id: data.id || payload.userId || payload.id || payload.sub,
    name: data.name || payload.name || payload.fullName || payload.sub || 'User',
    email: data.email || payload.email || '',
    role: data.role || payload.role || payload.authorities?.[0] || '',
  };
};

const normalizeAuthResponse = (data) => {
  const payload = data?.data || data;
  const token = payload?.token || payload?.jwt || payload?.accessToken || data?.token || data?.jwt || data?.accessToken;
  const user = normalizeUser(payload, token);
  return { token, user };
};

const normalizeRegistrationResponse = (data, payload) => ({
  message: data.message || data.data?.message || 'Registration successful. Check your email for OTP.',
  email: data.email || data.data?.email || payload.email,
});

export const authService = {
  async sendOtp(email) {
    try {
      const response = await axios.post(`${API}/auth/send-otp`, { email });
      return response.data;
    } catch (error) {
      throw toApiError(error, 'Unable to send OTP right now.');
    }
  },

  async login(email, password) {
    try {
      const response = await axios.post(`${API}/auth/login`, { email, password });
      return normalizeAuthResponse(response.data);
    } catch (error) {
      throw toApiError(error, 'Unable to sign in right now.');
    }
  },

  async register(payload) {
    try {
      const response = await axios.post(`${API}/auth/register`, payload);
      return normalizeRegistrationResponse(response.data, payload);
    } catch (error) {
      throw toApiError(error, 'Unable to register right now.');
    }
  },

  async verifyOtp(email, otp) {
    try {
      const response = await axios.post(`${API}/auth/verify-otp`, { email, otp });
      return response.data;
    } catch (error) {
      throw toApiError(error, 'Invalid OTP.');
    }
  },

  async verifyOtpLogin(email, otp) {
    try {
      const response = await axios.post(`${API}/auth/verify-otp`, { email, otp });
      const normalized = normalizeAuthResponse(response.data);
      return {
        token: normalized.token,
        user: normalized.user || { email, name: email.split('@')[0], role: 'student' },
      };
    } catch (error) {
      throw toApiError(error, 'Invalid OTP.');
    }
  },

  async resendOtp(email) {
    try {
      const response = await axios.post(`${API}/auth/resend-otp`, { email });
      return response.data;
    } catch (error) {
      throw toApiError(error, 'Unable to resend OTP right now.');
    }
  },
};

export default authService;
