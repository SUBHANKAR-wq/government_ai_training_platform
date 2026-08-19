import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  BookOpen, 
  MessageSquare, 
  BarChart2, 
  ArrowRight,
  Shield,
  Clock,
  CheckCircle2,
  Cpu
} from 'lucide-react';

export function Dashboard() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Hero Section */}
      <section className="bg-white rounded-xl shadow-sm border border-gov-border overflow-hidden">
        <div className="bg-gov-navy text-white p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 transform translate-x-1/3 -translate-y-1/4">
            <Shield className="w-96 h-96" />
          </div>
          <div className="relative z-10">
            {/* AIPNT Branding Bar */}
            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/20">
              <div className="bg-white rounded-xl p-2 shadow-lg flex-shrink-0">
                <img
                  src="/aipnt-logo.png"
                  alt="AIPNT Technologies Private Limited"
                  className="w-14 h-14 object-contain"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-blue-300 uppercase tracking-widest mb-0.5">Presented by</p>
                <p className="text-lg font-bold text-white leading-tight">AIPNT Technologies Private Limited</p>
                <p className="text-sm text-blue-200">AI-Powered Solutions for Smarter Governance</p>
              </div>
            </div>

            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                Transform Routine Government Work with AI
              </h1>
              <p className="text-lg text-blue-100 mb-6 max-w-2xl">
                Learn how AI can assist with drafting, summarization, grievance handling and data analysis.
              </p>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-4 rounded-lg mb-8 text-sm leading-relaxed max-w-2xl">
                AI is not here to replace administrative judgment. It is here to reduce repetitive work, organize information and help officers focus on decisions that require human judgment.
              </div>
              <Link
                to="/communication"
                className="inline-flex items-center gap-2 bg-gov-saffron hover:bg-gov-saffron-light text-gov-navy font-bold px-6 py-3 rounded-lg transition-colors shadow-lg"
              >
                Start Training
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
        
        {/* Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-gov-border bg-gray-50">
          <div className="p-4 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-bold text-gov-navy mb-1">4</span>
            <span className="text-xs text-gov-muted uppercase tracking-wider font-semibold">AI Modules</span>
          </div>
          <div className="p-4 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-bold text-gov-navy mb-1">15+</span>
            <span className="text-xs text-gov-muted uppercase tracking-wider font-semibold">Use Cases</span>
          </div>
          <div className="p-4 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-bold text-gov-navy mb-1">4</span>
            <span className="text-xs text-gov-muted uppercase tracking-wider font-semibold">Workflows</span>
          </div>
          <div className="p-4 flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-bold text-gov-navy mb-1">10</span>
            <span className="text-xs text-gov-muted uppercase tracking-wider font-semibold">Safety Rules</span>
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section>
        <h2 className="text-2xl font-bold text-gov-charcoal mb-6 flex items-center gap-2">
          <Cpu className="w-6 h-6 text-gov-navy" />
          Training Modules
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Module 1 */}
          <div className="gov-card flex flex-col overflow-hidden hover:shadow-gov-md transition-shadow group">
            <div className="h-2 bg-blue-500 w-full"></div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <FileText className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 bg-gray-100 text-gov-navy text-xs font-bold rounded-full">01</span>
              </div>
              <h3 className="text-xl font-bold text-gov-charcoal mb-2">Official Communication</h3>
              <p className="text-gov-muted text-sm mb-4 flex-1">
                Draft notices, official letters, meeting agendas, action points and follow-up communications.
              </p>
              <div className="bg-gray-50 p-3 rounded text-sm text-gray-600 italic mb-6 border border-gray-100">
                Example: District-level review meeting communication package
              </div>
              <Link 
                to="/communication" 
                className="w-full gov-btn-secondary text-center flex justify-center items-center gap-2"
              >
                Open Module
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Module 2 */}
          <div className="gov-card flex flex-col overflow-hidden hover:shadow-gov-md transition-shadow group">
            <div className="h-2 bg-emerald-500 w-full"></div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <BookOpen className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 bg-gray-100 text-gov-navy text-xs font-bold rounded-full">02</span>
              </div>
              <h3 className="text-xl font-bold text-gov-charcoal mb-2">Executive Summary</h3>
              <p className="text-gov-muted text-sm mb-4 flex-1">
                Transform lengthy government orders and circulars into clear, actionable summaries.
              </p>
              <div className="bg-gray-50 p-3 rounded text-sm text-gray-600 italic mb-6 border border-gray-100">
                Example: Quarterly report submission circular
              </div>
              <Link 
                to="/summary" 
                className="w-full gov-btn-secondary text-center flex justify-center items-center gap-2"
              >
                Open Module
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Module 3 */}
          <div className="gov-card flex flex-col overflow-hidden hover:shadow-gov-md transition-shadow group">
            <div className="h-2 bg-purple-500 w-full"></div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-purple-50 text-purple-600 rounded-lg group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 bg-gray-100 text-gov-navy text-xs font-bold rounded-full">03</span>
              </div>
              <h3 className="text-xl font-bold text-gov-charcoal mb-2">Citizen Grievance Assistant</h3>
              <p className="text-gov-muted text-sm mb-4 flex-1">
                Organize, categorize and draft responses to citizen complaints efficiently.
              </p>
              <div className="bg-gray-50 p-3 rounded text-sm text-gray-600 italic mb-6 border border-gray-100">
                Example: Road repair, pension delay and land record complaints
              </div>
              <Link 
                to="/grievance" 
                className="w-full gov-btn-secondary text-center flex justify-center items-center gap-2"
              >
                Open Module
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Module 4 */}
          <div className="gov-card flex flex-col overflow-hidden hover:shadow-gov-md transition-shadow group">
            <div className="h-2 bg-amber-500 w-full"></div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-amber-50 text-amber-600 rounded-lg group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <BarChart2 className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 bg-gray-100 text-gov-navy text-xs font-bold rounded-full">04</span>
              </div>
              <h3 className="text-xl font-bold text-gov-charcoal mb-2">Data Analysis</h3>
              <p className="text-gov-muted text-sm mb-4 flex-1">
                Analyze office datasets to identify trends, pending cases and areas requiring attention.
              </p>
              <div className="bg-gray-50 p-3 rounded text-sm text-gray-600 italic mb-6 border border-gray-100">
                Example: Department case management dataset with 80 records
              </div>
              <Link 
                to="/analysis" 
                className="w-full gov-btn-secondary text-center flex justify-center items-center gap-2"
              >
                Open Module
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Training Flow */}
      <section className="bg-white rounded-xl p-8 border border-gov-border shadow-sm">
        <h2 className="text-xl font-bold text-gov-charcoal mb-6">Ideal Training Flow</h2>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative">
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10"></div>
          
          <div className="flex flex-col items-center bg-white p-2 z-10 w-full md:w-auto mb-6 md:mb-0">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mb-3 shadow-sm border border-blue-200">1</div>
            <h4 className="font-bold text-sm text-gray-800">Learn Basics</h4>
            <p className="text-xs text-gray-500 text-center w-24">Read Training Guide</p>
          </div>
          
          <div className="flex flex-col items-center bg-white p-2 z-10 w-full md:w-auto mb-6 md:mb-0">
            <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-lg mb-3 shadow-sm border border-amber-200">2</div>
            <h4 className="font-bold text-sm text-gray-800">Safety First</h4>
            <p className="text-xs text-gray-500 text-center w-24">Review AI Rules</p>
          </div>
          
          <div className="flex flex-col items-center bg-white p-2 z-10 w-full md:w-auto mb-6 md:mb-0">
            <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-lg mb-3 shadow-sm border border-purple-200">3</div>
            <h4 className="font-bold text-sm text-gray-800">Practice</h4>
            <p className="text-xs text-gray-500 text-center w-24">Try 4 Modules</p>
          </div>
          
          <div className="flex flex-col items-center bg-white p-2 z-10 w-full md:w-auto">
            <div className="w-12 h-12 rounded-full bg-green-100 text-green-600 flex items-center justify-center mb-3 shadow-sm border border-green-200">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm text-gray-800">Apply</h4>
            <p className="text-xs text-gray-500 text-center w-24">Use in daily work</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-sm text-gov-muted py-6">
        <p>GovAI Productivity Assistant v1.0 | Interactive Training Platform</p>
        <p className="text-xs mt-1">Disclaimer: This is a training simulator. Output generated should not be used without human verification.</p>
      </footer>
    </div>
  );
}
