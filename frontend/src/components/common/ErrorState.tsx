import React from 'react';
import { AlertOctagon } from 'lucide-react';

export function ErrorState({ title, message }: { title: string; message: string }) {
  return (
    <div className="p-6 bg-red-50 border border-red-200 rounded-lg flex flex-col items-center text-center">
      <AlertOctagon className="w-10 h-10 text-red-500 mb-3" />
      <h3 className="text-lg font-bold text-red-800 mb-2">{title}</h3>
      <p className="text-sm text-red-600">{message}</p>
      <button 
        onClick={() => window.location.reload()}
        className="mt-4 px-4 py-2 bg-white text-red-600 border border-red-200 rounded-md text-sm font-medium hover:bg-red-50 transition-colors"
      >
        Refresh Page
      </button>
    </div>
  );
}
