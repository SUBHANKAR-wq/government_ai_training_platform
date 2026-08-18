import React, { useState } from 'react';
import { Shield, Check } from 'lucide-react';

export function PrivacyNotice({ message, requireAcknowledge = false, onAcknowledge }: { message: string; requireAcknowledge?: boolean; onAcknowledge?: () => void }) {
  const [acknowledged, setAcknowledged] = useState(false);

  const handleAcknowledge = () => {
    setAcknowledged(true);
    if (onAcknowledge) onAcknowledge();
  };

  if (acknowledged && requireAcknowledge) return null;

  return (
    <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-md my-4">
      <div className="flex items-start">
        <Shield className="h-5 w-5 text-amber-500 mt-0.5 mr-3 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="text-sm font-bold text-amber-800 mb-1">Privacy & Security Notice</h3>
          <p className="text-sm text-amber-700">{message}</p>
          
          {requireAcknowledge && (
            <button
              onClick={handleAcknowledge}
              className="mt-3 flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-800 text-sm font-medium rounded transition-colors"
            >
              <Check className="w-4 h-4" />
              I understand and have removed personal data
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
