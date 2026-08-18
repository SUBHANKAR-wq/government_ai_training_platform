import React from 'react';
import { LucideIcon } from 'lucide-react';

export function EmptyState({ icon: Icon, title, description }: { icon: LucideIcon; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-gray-200 rounded-lg bg-gray-50">
      <div className="p-4 bg-white rounded-full shadow-sm mb-4">
        <Icon className="w-8 h-8 text-gov-muted" />
      </div>
      <h3 className="text-lg font-medium text-gov-charcoal mb-2">{title}</h3>
      <p className="text-sm text-gov-muted max-w-sm">{description}</p>
    </div>
  );
}
