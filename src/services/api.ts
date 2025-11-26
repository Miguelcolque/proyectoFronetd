import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Error en la petición:', error);
    return Promise.reject(error);
  }
);

export const vacasApi = {
  getAll: () => api.get('/vacas'),
  getById: (id: string) => api.get(`/vacas/${id}`),
  create: (data: any) => api.post('/vacas', data),
  update: (id: string, data: any) => api.put(`/vacas/${id}`, data),
  delete: (id: string) => api.delete(`/vacas/${id}`),
};

export const empleadosApi = {
  getAll: () => api.get('/empleados'),
  getById: (id: string) => api.get(`/empleados/${id}`),
  create: (data: any) => api.post('/empleados', data),
  update: (id: string, data: any) => api.put(`/empleados/${id}`, data),
  delete: (id: string) => api.delete(`/empleados/${id}`),
};

export const produccionApi = {
  getAll: () => api.get('/produccion'),
  getById: (id: string) => api.get(`/produccion/${id}`),
  create: (data: any) => api.post('/produccion', data),
  update: (id: string, data: any) => api.put(`/produccion/${id}`, data),
  delete: (id: string) => api.delete(`/produccion/${id}`),
  getByVaca: (idVaca: string) => api.get(`/produccion/vaca/${idVaca}`),
};

export const distribucionApi = {
  getAll: () => api.get('/distribucion'),
  getById: (id: string) => api.get(`/distribucion/${id}`),
  create: (data: any) => api.post('/distribucion', data),
  update: (id: string, data: any) => api.put(`/distribucion/${id}`, data),
  delete: (id: string) => api.delete(`/distribucion/${id}`),
  updateEstado: (id: string, estado: string) => 
    api.patch(`/distribucion/${id}/estado`, { estado }),
};

export default api;
