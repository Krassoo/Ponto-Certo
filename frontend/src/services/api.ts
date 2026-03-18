import axios from 'axios';
import { Property, ContactMessage } from '../types/index.js';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  // Properties endpoints
  getProperties: async (): Promise<Property[]> => {
    try {
      const response = await api.get('/properties');
      const payload = response.data;
      // O backend retorna { success: true, data: [...], ... }
      return Array.isArray(payload?.data) ? payload.data : payload;
    } catch (error) {
      console.error('Erro ao buscar propriedades:', error);
      return [];
    }
  },

  getProperty: async (id: string): Promise<Property | null> => {
    try {
      const response = await api.get(`/properties/${id}`);
      const payload = response.data;
      return payload?.data ?? payload;
    } catch (error) {
      console.error('Erro ao buscar propriedade:', error);
      return null;
    }
  },

  // Contact endpoints
  sendContact: async (data: ContactMessage): Promise<boolean> => {
    try {
      await api.post('/contact', data);
      return true;
    } catch (error) {
      console.error('Erro ao enviar contato:', error);
      return false;
    }
  },

  // Health check
  healthCheck: async (): Promise<boolean> => {
    try {
      const response = await api.get('/health');
      return response.status === 200;
    } catch (error) {
      console.error('API indisponível:', error);
      return false;
    }
  },
};

export default apiService;
