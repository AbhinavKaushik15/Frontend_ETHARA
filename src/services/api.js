// API service for employees, attendance, and dashboard
import axios from 'axios';
import { mockData } from './mockData.js';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://backend-ethara.onrender.com';
const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true' || false;
const API_TIMEOUT = 5000; // 5 seconds

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
      console.error('API Request Timeout: The server took too long to respond');
    } else if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.status, error.response.data);
    } else if (error.request) {
      // Request was made but no response received
      console.error('Network Error: Unable to connect to server. Is the backend running?');
    } else {
      // Something else happened
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// Helper function to handle API calls with fallback to mock data
const apiCall = async (apiFunction, mockFunction, useMock = USE_MOCK_DATA) => {
  if (useMock) {
    console.log('Using mock data (VITE_USE_MOCK_DATA is enabled)');
    return mockFunction();
  }
  
  try {
    return await apiFunction();
  } catch (error) {
    // If it's a network error or timeout, fall back to mock data
    if (!error.response && (error.code === 'ECONNABORTED' || error.request || error.message?.includes('timeout'))) {
      console.warn('Backend unavailable, falling back to mock data');
      return mockFunction();
    }
    // Re-throw other errors (like 400, 404, 500, etc.)
    throw error;
  }
};

// Employees API
export const employeesAPI = {
  getAll: async () => {
    const apiFn = () => api.get('/employees').then(res => res.data);
    const mockFn = () => Promise.resolve(mockData.getEmployees());
    return apiCall(apiFn, mockFn);
  },
  
  getById: async (id) => {
    const response = await api.get(`/employees/${id}`);
    return response.data;
  },
  
  create: async (employee) => {
    const apiFn = () => api.post('/employees', employee).then(res => res.data);
    const mockFn = () => Promise.resolve(mockData.createEmployee(employee));
    return apiCall(apiFn, mockFn);
  },
  
  update: async (id, employee) => {
    const apiFn = () => api.put(`/employees/${id}`, employee).then(res => res.data);
    const mockFn = () => Promise.resolve(mockData.updateEmployee(id, employee));
    return apiCall(apiFn, mockFn);
  },
  
  delete: async (id) => {
    const apiFn = () => api.delete(`/employees/${id}`).then(res => res.data);
    const mockFn = () => Promise.resolve(mockData.deleteEmployee(id));
    return apiCall(apiFn, mockFn);
  },
};

// Attendance API
export const attendanceAPI = {
  getAll: async (date = null) => {
    const apiFn = () => {
      const params = date ? { date } : {};
      return api.get('/attendance', { params }).then(res => res.data);
    };
    const mockFn = () => Promise.resolve(mockData.getAttendance(date));
    return apiCall(apiFn, mockFn);
  },
  
  getByEmployeeId: async (employeeId) => {
    const response = await api.get(`/attendance/${employeeId}`);
    return response.data;
  },
  
  markAttendance: async (employeeId, date, status) => {
    const apiFn = () => api.post('/attendance', {
      employeeId,
      date,
      status,
    }).then(res => res.data);
    const mockFn = () => Promise.resolve(mockData.markAttendance(employeeId, date, status));
    return apiCall(apiFn, mockFn);
  },
  
  getTodayAttendance: async () => {
    const today = new Date().toISOString().split('T')[0];
    const apiFn = () => api.get('/attendance', { params: { date: today } }).then(res => res.data);
    const mockFn = () => Promise.resolve(mockData.getAttendance(today));
    return apiCall(apiFn, mockFn);
  },
};

// Dashboard API
export const dashboardAPI = {
  getStats: async () => {
    const apiFn = () => api.get('/dashboard/stats').then(res => res.data);
    const mockFn = () => Promise.resolve(mockData.getDashboardStats());
    return apiCall(apiFn, mockFn);
  },
};
