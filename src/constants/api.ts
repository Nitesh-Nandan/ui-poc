// API base URL
export const API_BASE_URL = __DEV__
  ? 'http://localhost:3000/api'
  : 'https://api.example.com';

// API endpoints
export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  SIGNUP: '/auth/signup',
  LOGOUT: '/auth/logout',
  REFRESH_TOKEN: '/auth/refresh',

  // User
  USER_PROFILE: '/user/profile',
  UPDATE_PROFILE: '/user/update',

  // Jobs
  JOBS: '/jobs',
  JOB_DETAIL: (id: string) => `/jobs/${id}`,
  CREATE_JOB: '/jobs/create',
  UPDATE_JOB: (id: string) => `/jobs/${id}/update`,
  DELETE_JOB: (id: string) => `/jobs/${id}/delete`,

  // Applications
  APPLICATIONS: '/applications',
  APPLICATION_DETAIL: (id: string) => `/applications/${id}`,
  APPLY_JOB: '/applications/apply',
  UPDATE_APPLICATION: (id: string) => `/applications/${id}/update`,
} as const;

