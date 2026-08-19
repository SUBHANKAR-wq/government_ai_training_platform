import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  BookOpen, 
  MessageSquare, 
  BarChart2, 
  GraduationCap, 
  Shield, 
  Info
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { useAppContext } from '../../context/AppContext';

const modules = [
  { path: '/communication', icon: FileText, label: '01 Official Communication' },
  { path: '/summary', icon: BookOpen, label: '02 Executive Summary' },
  { path: '/grievance', icon: MessageSquare, label: '03 Citizen Grievance' },
  { path: '/analysis', icon: BarChart2, label: '04 Data Analysis' },
];

const resources = [
  { path: '/training-guide', icon: GraduationCap, label: 'Training Guide' },
  { path: '/responsible-ai', icon: Shield, label: 'Responsible AI' },
  { path: '/about', icon: Info, label: 'About' },
];

export function Sidebar() {
  const { mode, setSidebarOpen } = useAppContext();
  const location = useLocation();

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gov-navy text-white shadow-lg">
      <div className="p-4 flex-1 overflow-y-auto">
        <div className="mb-8 hidden lg:block">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-white rounded-lg p-1.5 flex-shrink-0">
              <img src="/aipnt-logo.png" alt="AIPNT" className="w-8 h-8 object-contain" />
            </div>
            <div className="min-w-0">
              <span className="font-bold text-base text-white leading-none block">GovAI Assistant</span>
              <span className="text-[10px] text-blue-300 leading-none block truncate">AIPNT Technologies Pvt Ltd</span>
            </div>
          </div>
        </div>

        <nav className="space-y-6">
          <div>
            <NavLink
              to="/"
              onClick={handleLinkClick}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2 rounded-md transition-colors",
                isActive ? "bg-gov-navy-light text-white" : "text-gray-300 hover:bg-gov-navy-dark hover:text-white"
              )}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span className="font-medium">Dashboard</span>
            </NavLink>
          </div>

          <div>
            <h3 className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Modules</h3>
            <ul className="space-y-1">
              {modules.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={handleLinkClick}
                    className={({ isActive }) => cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm",
                      isActive ? "bg-gov-navy-light text-white" : "text-gray-300 hover:bg-gov-navy-dark hover:text-white"
                    )}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Resources</h3>
            <ul className="space-y-1">
              {resources.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={handleLinkClick}
                    className={({ isActive }) => cn(
                      "flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm",
                      isActive ? "bg-gov-navy-light text-white" : "text-gray-300 hover:bg-gov-navy-dark hover:text-white"
                    )}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>

      {mode === 'demo' && (
        <div className="p-4 border-t border-gov-navy-light">
          <div className="bg-amber-500/20 text-amber-300 px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            Demo Mode Active
          </div>
        </div>
      )}
    </div>
  );
}
