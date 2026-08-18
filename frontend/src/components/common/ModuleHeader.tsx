import React from 'react';

export function ModuleHeader({ 
  number, 
  title, 
  description, 
  trainingMode, 
  onToggleTraining 
}: { 
  number: string; 
  title: string; 
  description: string; 
  trainingMode: boolean; 
  onToggleTraining?: () => void;
}) {
  return (
    <div className="mb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <span className="px-2 py-1 bg-gov-navy text-white text-xs font-bold rounded">
            {number}
          </span>
          <h1 className="text-2xl font-bold text-gov-charcoal">{title}</h1>
        </div>
        <p className="text-gov-muted">{description}</p>
      </div>
      
      {onToggleTraining && (
        <div className="flex items-center gap-2 bg-white p-2 rounded-lg border border-gray-200 shadow-sm flex-shrink-0">
          <span className="text-sm font-medium text-gray-700">Training Mode</span>
          <button 
            onClick={onToggleTraining}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${trainingMode ? 'bg-amber-500' : 'bg-gray-300'}`}
          >
            <span className="sr-only">Toggle training mode</span>
            <span 
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${trainingMode ? 'translate-x-6' : 'translate-x-1'}`}
            />
          </button>
        </div>
      )}
    </div>
  );
}
