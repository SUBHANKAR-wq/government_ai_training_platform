import React from 'react';
import { Lightbulb } from 'lucide-react';

export function TrainingModePanel({ scenario, objective, steps }: { scenario: string; objective: string; steps: string[] }) {
  return (
    <div className="bg-amber-50 rounded-lg border border-amber-200 p-4 mb-6">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-amber-100 rounded-full text-amber-600 flex-shrink-0 mt-1">
          <Lightbulb className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-bold text-amber-900 text-lg mb-1">Training Scenario</h3>
          <p className="text-sm text-amber-800 mb-2"><strong>Context:</strong> {scenario}</p>
          <p className="text-sm text-amber-800 mb-4"><strong>Objective:</strong> {objective}</p>
          
          <div className="bg-white/60 rounded p-3 text-sm">
            <p className="font-semibold text-amber-900 mb-2">Suggested Steps:</p>
            <ol className="list-decimal pl-5 space-y-1 text-amber-800">
              {steps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
