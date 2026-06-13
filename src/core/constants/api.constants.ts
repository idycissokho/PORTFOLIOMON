export const API_BASE_URL = 'http://localhost:3000/api/v1';

export const API_ROUTES = {
  auth: {
    register:        '/auth/register',
    login:           '/auth/login',
    refresh:         '/auth/refresh',
    logout:          '/auth/logout',
    google:          '/auth/google',
    googleCallback:  '/auth/google/callback',
  },
  users: {
    me:              '/users/me',
    list:            '/users',
    byId:            (id: string) => `/users/${id}`,
    toggleActive:    (id: string) => `/users/${id}/toggle-active`,
  },
  profile: {
    me:              '/profiles/me',
    theme:           '/profiles/me/theme',
    publish:         '/profiles/me/publish',
  },
  themes: {
    list:            '/themes',
    byId:            (id: string) => `/themes/${id}`,
    active:          '/themes/active',
  },
  experiences: {
    base:            '/experiences',
    byId:            (id: string) => `/experiences/${id}`,
  },
  education: {
    base:            '/education',
    byId:            (id: string) => `/education/${id}`,
  },
  skills: {
    base:            '/skills',
    byId:            (id: string) => `/skills/${id}`,
  },
  projects: {
    base:            '/projects',
    byId:            (id: string) => `/projects/${id}`,
  },
  uploads: {
    avatar:          '/uploads/avatar',
    cv:              '/uploads/cv',
    projectImage:    (id: string) => `/uploads/projects/${id}/image`,
  },
  portfolio: {
    bySlug:          (slug: string) => `/portfolio/${slug}`,
  },
  cv: {
    me:              '/cv/me',
  },
} as const;