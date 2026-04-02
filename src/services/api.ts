import axios from 'axios';
import { LOCAL_STORAGE_KEYS } from '../utils/constants';

export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';
export const BACKEND_ORIGIN = 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(LOCAL_STORAGE_KEYS.AUTH_TOKEN);
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

const unwrapArray = <T,>(payload: any): T[] => {
  if (Array.isArray(payload)) {
    return payload;
  }

  if (Array.isArray(payload?.data?.content)) {
    return payload.data.content;
  }

  if (Array.isArray(payload?.content)) {
    return payload.content;
  }

  if (Array.isArray(payload?.data)) {
    return payload.data;
  }

  if (Array.isArray(payload?.items)) {
    return payload.items;
  }

  return [];
};

const humanizePaths = (paths: string[]) => paths.join(' or ');

export const buildApiErrorMessage = (error: any, resourceLabel: string, paths: string[]) => {
  const backendMessage =
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message;

  if (!error?.response) {
    return `${resourceLabel} could not be loaded because the Spring Boot backend is unreachable at ${BACKEND_ORIGIN}. Start the backend and allow CORS for http://localhost:3000.`;
  }

  if (error.response.status === 404) {
    return `${resourceLabel} endpoint not found. Expected ${humanizePaths(paths)} under ${API_BASE_URL}.`;
  }

  if (error.response.status === 403) {
    return `Access denied while loading ${resourceLabel.toLowerCase()}. Check backend security or CORS settings.`;
  }

  if (error.response.status >= 500) {
    return `The backend returned a server error while loading ${resourceLabel.toLowerCase()}. Check the Spring Boot logs.`;
  }

  if (typeof backendMessage === 'string' && backendMessage.trim()) {
    return backendMessage;
  }

  return `Failed to load ${resourceLabel.toLowerCase()}.`;
};

export const fetchCollection = async <T,>(paths: string[], resourceLabel: string): Promise<T[]> => {
  let latestError: any = null;

  for (const path of paths) {
    try {
      const response = await api.get(path);
      return unwrapArray<T>(response.data);
    } catch (error: any) {
      latestError = error;
      if (error?.response?.status !== 404) {
        break;
      }
    }
  }

  throw new Error(buildApiErrorMessage(latestError, resourceLabel, paths));
};

export default api;
