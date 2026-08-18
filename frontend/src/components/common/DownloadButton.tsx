import React, { useState, useRef, useEffect } from 'react';
import { Download, ChevronDown } from 'lucide-react';
import { downloadText } from '../../lib/utils';

export function DownloadButton({ content, filename }: { content: string; filename: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDownload = (format: 'txt' | 'csv') => {
    downloadText(content, `${filename}.${format}`, format === 'csv' ? 'text/csv' : 'text/plain');
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <div className="flex rounded-md shadow-sm">
        <button
          onClick={() => handleDownload('txt')}
          className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-gov-navy hover:bg-gov-navy-light rounded-l-md transition-colors border border-gov-navy focus:z-10 focus:ring-2 focus:ring-gov-navy focus:outline-none"
        >
          <Download className="w-4 h-4" />
          Download TXT
        </button>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="px-2 py-1.5 text-sm font-medium text-white bg-gov-navy hover:bg-gov-navy-light rounded-r-md border-l border-gov-navy-dark transition-colors focus:z-10 focus:ring-2 focus:ring-gov-navy focus:outline-none"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </div>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-36 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20">
          <div className="py-1" role="menu" aria-orientation="vertical">
            <button
              onClick={() => handleDownload('txt')}
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              role="menuitem"
            >
              As Text (.txt)
            </button>
            <button
              onClick={() => handleDownload('csv')}
              className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              role="menuitem"
            >
              As CSV (.csv)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
