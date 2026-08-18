import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 60000,
});

export const communicationAPI = {
  generate: (data: any) => api.post('/communication/generate', data),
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
