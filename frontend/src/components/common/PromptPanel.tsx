import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Terminal } from 'lucide-react';

export function PromptPanel({ title = "View AI Prompt", prompt }: { title?: string, prompt: string }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-gov-border rounded-md overflow-hidden my-4 bg-white">
      <button 
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-4 py-2 bg-gray-50 hover:bg-gray-100 transition-colors"
      >
        <div className="flex items-center gap-2 text-sm font-medium text-gov-charcoal">
          <Terminal className="w-4 h-4 text-gov-muted" />
          {title}
        </div>
        {expanded ? <ChevronUp className="w-4 h-4 text-gov-muted" /> : <ChevronDown className="w-4 h-4 text-gov-muted" />}
      </button>
      
      {expanded && (
        <div className="p-4 border-t border-gov-border bg-gray-900 text-gray-100 overflow-x-auto">
          <pre className="text-xs font-mono whitespace-pre-wrap">{prompt}</pre>
        </div>
      )}
    </div>
  );
}
