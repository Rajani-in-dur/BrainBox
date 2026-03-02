import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const subjectService = {
  getAll: () => api.get('/subjects'),
  getById: (id) => api.get(`/subjects/${id}`),
};

export const videoService = {
  getBySectionId: (sectionId) => api.get(`/videos/section/${sectionId}`),
  getById: (id) => api.get(`/video/${id}`),
};

export const enrollmentService = {
  enroll: (subject_id) => api.post('/enroll', { subject_id }),
  getEnrollments: () => api.get('/enroll'),
};

export const progressService = {
  save: (data) => api.post('/progress/save', data),
  get: (videoId) => api.get(`/progress/${videoId}`),
  getCourseProgress: (subjectId) => api.get(`/progress/course/${subjectId}`),
};

export default api;
