import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AppProvider } from './context/AppContext';
import App from './App';
import GeminiChat from './components/common/GeminiChat';
import './index.css';

const root = createRoot(document.getElementById('root')!);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AppProvider>
        <App />
        <Toaster position="top-right" />
        {/* Gemini AI Chatbot — floats on all pages */}
        <GeminiChat />
      </AppProvider>
    </BrowserRouter>
  </React.StrictMode>
);
