// frontend/src/services/api.js
import axios from 'axios';

const API_URL = '/api';

// Auth endpoints
export const registerUser = (userData) => {
  return axios.post(`${API_URL}/auth/register`, userData);
};

export const loginUser = (credentials) => {
  return axios.post(`${API_URL}/auth/login`, credentials);
};

export const getMe = () => {
  return axios.get(`${API_URL}/auth/me`);
};

// Complaint endpoints
export const submitComplaint = (complaintData) => {
  return axios.post(`${API_URL}/complaints`, complaintData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

export const getAllComplaints = (params) => {
  return axios.get(`${API_URL}/complaints`, { params });
};

export const getComplaint = (id) => {
  return axios.get(`${API_URL}/complaints/${id}`);
};

export const updateComplaintStatus = (id, status) => {
  return axios.put(`${API_URL}/complaints/${id}/status`, { status });
};

export const deleteComplaint = (id) => {
  return axios.delete(`${API_URL}/complaints/${id}`);
};

// User endpoints
export const getUserComplaints = (userId, params) => {
  return axios.get(`${API_URL}/user/${userId}/complaints`, { params });
};