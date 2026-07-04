/* ═══════════════════════════════════════════════════════════════
   NetPark — api.js
   Client API pour le backend NestJS
═══════════════════════════════════════════════════════════════ */

'use strict';

const API_BASE = 'http://localhost:3000/api';

function getToken() {
  return localStorage.getItem('netpark_token');
}

function setToken(token) {
  if (token) localStorage.setItem('netpark_token', token);
  else localStorage.removeItem('netpark_token');
}

function getStoredAdmin() {
  const raw = localStorage.getItem('netpark_admin');
  return raw ? JSON.parse(raw) : null;
}

function setStoredAdmin(admin) {
  if (admin) localStorage.setItem('netpark_admin', JSON.stringify(admin));
  else localStorage.removeItem('netpark_admin');
}

async function apiRequest(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  let data = null;
  const text = await res.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }
  }

  if (!res.ok) {
    const msg = Array.isArray(data?.message)
      ? data.message.join(', ')
      : data?.message || `Erreur ${res.status}`;
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }

  return data;
}

const api = {
  getToken,
  setToken,
  getStoredAdmin,
  setStoredAdmin,

  async checkSetup() {
    return apiRequest('/auth/setup');
  },

  async register(payload) {
    const data = await apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    setToken(data.accessToken);
    setStoredAdmin(data.admin);
    return data;
  },

  async login(payload) {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    setToken(data.accessToken);
    setStoredAdmin(data.admin);
    return data;
  },

  async me() {
    return apiRequest('/auth/me');
  },

  async updateMe(payload) {
    const data = await apiRequest('/auth/me', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
    setStoredAdmin(data);
    return data;
  },

  logout() {
    setToken(null);
    setStoredAdmin(null);
  },

  async getEquipements(statut) {
    const q = statut ? `?statut=${statut}` : '';
    return apiRequest(`/equipements${q}`);
  },

  async createEquipement(payload) {
    return apiRequest('/equipements', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async getPersonnel() {
    return apiRequest('/personnel');
  },

  async createPersonnel(payload) {
    return apiRequest('/personnel', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async getIncidents(statut) {
    const q = statut ? `?statut=${statut}` : '';
    return apiRequest(`/incidents${q}`);
  },

  async createIncident(payload) {
    return apiRequest('/incidents', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async resolveIncident(id) {
    return apiRequest(`/incidents/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ statut: 'resolved' }),
    });
  },

  async getDashboardStats() {
    return apiRequest('/dashboard/stats');
  },

  async getDonutData() {
    return apiRequest('/dashboard/donut');
  },

  async getActivity(limit = 10) {
    return apiRequest(`/dashboard/activity?limit=${limit}`);
  },

  async getMonthlyIncidents(year) {
    const q = year ? `?year=${year}` : '';
    return apiRequest(`/dashboard/monthly-incidents${q}`);
  },

  async getHealth() {
    return apiRequest('/dashboard/health');
  },
};

window.NetParkAPI = api;
