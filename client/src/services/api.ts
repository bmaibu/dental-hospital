import axios from 'axios';
import { Doctor, Service, Appointment, SuccessStory, Blog, GalleryItem, HospitalSetting, User } from '../types';

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || 'https://dental-hospital-g52e.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add Authorization header token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('srikanth_dental_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  login: async (credentials: { email: string; password: string }) => {
    const res = await api.post('/auth/login', credentials);
    return res.data;
  },
  getCurrentUser: async () => {
    const res = await api.get('/auth/me');
    return res.data;
  },
  getUsers: async () => {
    const res = await api.get('/auth/users');
    return res.data;
  },
  createUser: async (userData: Partial<User>) => {
    const res = await api.post('/auth/users', userData);
    return res.data;
  },
  changePassword: async (passwords: { currentPassword: string; newPassword: string }) => {
    const res = await api.put('/auth/change-password', passwords);
    return res.data;
  }
};

export const doctorService = {
  getAll: async () => {
    const res = await api.get('/doctors');
    return res.data;
  },
  getById: async (id: string) => {
    const res = await api.get(`/doctors/${id}`);
    return res.data;
  },
  create: async (data: Partial<Doctor>) => {
    const res = await api.post('/doctors', data);
    return res.data;
  },
  update: async (id: string, data: Partial<Doctor>) => {
    const res = await api.put(`/doctors/${id}`, data);
    return res.data;
  },
  delete: async (id: string) => {
    const res = await api.delete(`/doctors/${id}`);
    return res.data;
  }
};

export const hospitalService = {
  getServices: async () => {
    const res = await api.get('/services');
    return res.data;
  },
  getServiceBySlug: async (slug: string) => {
    const res = await api.get(`/services/${slug}`);
    return res.data;
  },
  createService: async (data: Partial<Service>) => {
    const res = await api.post('/services', data);
    return res.data;
  },
  updateService: async (id: string, data: Partial<Service>) => {
    const res = await api.put(`/services/${id}`, data);
    return res.data;
  },
  deleteService: async (id: string) => {
    const res = await api.delete(`/services/${id}`);
    return res.data;
  }
};

export const successStoryService = {
  getAll: async () => {
    const res = await api.get('/success-stories');
    return res.data;
  },
  create: async (data: Partial<SuccessStory>) => {
    const res = await api.post('/success-stories', data);
    return res.data;
  },
  update: async (id: string, data: Partial<SuccessStory>) => {
    const res = await api.put(`/success-stories/${id}`, data);
    return res.data;
  },
  delete: async (id: string) => {
    const res = await api.delete(`/success-stories/${id}`);
    return res.data;
  }
};

export const blogService = {
  getAll: async () => {
    const res = await api.get('/blogs');
    return res.data;
  },
  getAllAdmin: async () => {
    const res = await api.get('/blogs/admin');
    return res.data;
  },
  getBySlug: async (slug: string) => {
    const res = await api.get(`/blogs/${slug}`);
    return res.data;
  },
  create: async (data: Partial<Blog>) => {
    const res = await api.post('/blogs', data);
    return res.data;
  },
  update: async (id: string, data: Partial<Blog>) => {
    const res = await api.put(`/blogs/${id}`, data);
    return res.data;
  },
  delete: async (id: string) => {
    const res = await api.delete(`/blogs/${id}`);
    return res.data;
  }
};

export const galleryService = {
  getAll: async () => {
    const res = await api.get('/gallery');
    return res.data;
  },
  create: async (data: Partial<GalleryItem>) => {
    const res = await api.post('/gallery', data);
    return res.data;
  },
  delete: async (id: string) => {
    const res = await api.delete(`/gallery/${id}`);
    return res.data;
  }
};

export default api;
