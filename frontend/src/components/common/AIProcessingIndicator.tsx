import React from 'react';

export function AIProcessingIndicator({ message, show }: { message: string; show: boolean }) {
  if (!show) return null;

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-white/50 backdrop-blur-sm rounded-lg border border-gov-border">
      <div className="flex items-center space-x-2">
        <div className="w-3 h-3 bg-gov-navy rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-3 h-3 bg-gov-navy rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-3 h-3 bg-gov-navy rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
      </div>
      <p className="mt-4 text-sm font-medium text-gov-navy-light animate-pulse">{message}</p>
    </div>
  );
}
