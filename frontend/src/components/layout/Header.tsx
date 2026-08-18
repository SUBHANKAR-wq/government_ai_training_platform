import React from 'react';
import { Menu, Shield, HelpCircle, Info } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { Link } from 'react-router-dom';

export function Header() {
  const { mode, setSidebarOpen } = useAppContext();

  return (
    <header className="bg-white border-b border-gov-border h-16 flex items-center justify-between px-4 lg:px-6 shadow-sm z-10">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden p-2 text-gov-muted hover:bg-gray-100 rounded-md transition-colors"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 lg:hidden">
          <Shield className="w-6 h-6 text-gov-navy" />
          <span className="font-bold text-lg text-gov-navy">GovAI</span>
        </div>
        <div className="hidden lg:flex flex-col">
          <h1 className="text-lg font-bold text-gov-navy leading-tight">GovAI Productivity Assistant</h1>
          <span className="text-xs text-gov-muted">Interactive AI Training for Government Officers</span>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <div className="hidden md:flex items-center gap-2 mr-4">
          <Link to="/training-guide" className="p-2 text-gov-muted hover:bg-gray-100 rounded-md transition-colors" title="Help">
            <HelpCircle className="w-5 h-5" />
          </Link>
          <Link to="/responsible-ai" className="p-2 text-gov-muted hover:bg-gray-100 rounded-md transition-colors" title="Privacy & Security">
            <Shield className="w-5 h-5" />
          </Link>
          <Link to="/about" className="p-2 text-gov-muted hover:bg-gray-100 rounded-md transition-colors" title="About">
            <Info className="w-5 h-5" />
          </Link>
        </div>

        {mode === 'demo' ? (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium border border-amber-200">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            Demo Mode
          </div>
        ) : (
          <div className="flex items-center gap-1.5 px-3 py-1 bg-gov-green/10 text-gov-green rounded-full text-xs font-medium border border-gov-green/20">
            <span className="w-2 h-2 rounded-full bg-gov-green"></span>
            API Mode
          </div>
        )}
      </div>
    </header>
  );
}
