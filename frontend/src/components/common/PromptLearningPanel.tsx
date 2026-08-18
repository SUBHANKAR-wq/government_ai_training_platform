import React from 'react';

export function PromptLearningPanel() {
  return (
    <div className="my-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="p-4 rounded-lg border border-red-200 bg-red-50">
        <h4 className="text-xs font-bold text-red-800 uppercase tracking-wider mb-2">Basic Prompt (Weak)</h4>
        <p className="text-sm text-red-900 italic">"Write a letter about the meeting on Monday."</p>
        <p className="text-xs text-red-700 mt-2 mt-auto">Vague, lacks context, missing audience and tone.</p>
      </div>
      
      <div className="p-4 rounded-lg border border-amber-200 bg-amber-50">
        <h4 className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-2">Better Prompt</h4>
        <p className="text-sm text-amber-900 italic">"Write an official letter to all block officers about the review meeting on Monday at 10 AM. Ask them to bring their progress reports."</p>
        <p className="text-xs text-amber-700 mt-2">Better, but lacks formatting instructions and specific tone.</p>
      </div>
      
      <div className="p-4 rounded-lg border border-green-200 bg-green-50 shadow-sm">
        <h4 className="text-xs font-bold text-green-800 uppercase tracking-wider mb-2">Best Practice</h4>
        <ul className="text-xs space-y-1.5 text-green-900">
          <li><strong>Role:</strong> Act as a Senior Govt Officer...</li>
          <li><strong>Context:</strong> Monthly district review...</li>
          <li><strong>Task:</strong> Draft an official meeting notice...</li>
          <li><strong>Constraints:</strong> Use formal tone, max 200 words...</li>
          <li><strong>Format:</strong> Include subject line, date, venue...</li>
        </ul>
      </div>
    </div>
  );
}
