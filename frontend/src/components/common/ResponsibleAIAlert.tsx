import React from 'react';
import { AlertTriangle } from 'lucide-react';

export function ResponsibleAIAlert() {
  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 text-blue-800 rounded text-xs border border-blue-100">
      <AlertTriangle className="w-4 h-4 flex-shrink-0 text-blue-600" />
      <span><strong>AI-generated draft</strong> — verify facts, dates, names and applicable rules before official use.</span>
    </div>
  );
}
