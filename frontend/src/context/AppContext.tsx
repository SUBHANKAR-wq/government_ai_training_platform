import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppMode } from '../types';
import { healthAPI } from '../services/api';

interface AppContextType {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<AppMode>('demo');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const checkHealth = async () => {
      try {
        await healthAPI.check();
        setMode('api');
      } catch (error) {
        setMode('demo');
      }
    };
    checkHealth();
  }, []);

  return (
    <AppContext.Provider value={{ mode, setMode, sidebarOpen, setSidebarOpen }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
