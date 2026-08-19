import axios from 'axios';

// In development: Vite proxy handles /api -> localhost:3001
// In production: VITE_API_URL points to deployed backend (e.g. Railway)
const baseURL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

const api = axios.create({
  baseURL,
  timeout: 60000,
});

export const communicationAPI = {
  generate: (data: any) => api.post('/communication/generate', data),
  extract: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/communication/extract', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
  extractText: (text: string) => api.post('/communication/extract', { text }),
};

export const summaryAPI = {
  analyzeText: (text: string) => api.post('/summary/analyze-text', { text }),
  uploadDocument: (file: File) => {
    const formData = new FormData();
    formData.append('document', file);
    return api.post('/summary/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
};

export const grievanceAPI = {
  process: (complaints: any[]) => api.post('/grievance/process', { complaints }),
  extract: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/grievance/extract', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
  extractText: (text: string) => api.post('/grievance/extract', { text }),
};

export const analysisAPI = {
  preview: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/analysis/preview', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
  previewPasted: (data: string) => api.post('/analysis/preview', { pastedData: data }),
  analyze: (payload: any) => api.post('/analysis/analyze', payload),
};

export const healthAPI = {
  check: () => api.get('/health'),
};

export const sessionAPI = {
  clear: () => api.delete('/session/clear'),
};
