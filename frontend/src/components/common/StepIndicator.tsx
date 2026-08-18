import React from 'react';
import { cn } from '../../lib/utils';
import { Check } from 'lucide-react';

export function StepIndicator({ steps, currentStep }: { steps: string[]; currentStep: number }) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between relative">
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-200 -z-10 rounded-full"></div>
        <div 
          className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-gov-navy -z-10 rounded-full transition-all duration-300"
          style={{ width: `${(Math.max(0, currentStep - 1) / (steps.length - 1)) * 100}%` }}
        ></div>
        
        {steps.map((step, idx) => {
          const isCompleted = idx < currentStep;
          const isCurrent = idx === currentStep;
          
          return (
            <div key={idx} className="flex flex-col items-center">
              <div 
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors",
                  isCompleted ? "bg-gov-navy border-gov-navy text-white" : 
                  isCurrent ? "bg-white border-gov-navy text-gov-navy shadow-md" : 
                  "bg-white border-gray-300 text-gray-400"
                )}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : (idx + 1)}
              </div>
              <span 
                className={cn(
                  "text-xs font-medium mt-2 max-w-[80px] text-center",
                  isCurrent ? "text-gov-navy" : 
                  isCompleted ? "text-gray-700" : "text-gray-400"
                )}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
