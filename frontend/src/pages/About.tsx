import React from 'react';
import { Shield, Info, ExternalLink, Code2, Database, Cpu } from 'lucide-react';

export function About() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gov-charcoal mb-2 flex items-center gap-3">
          <Info className="w-8 h-8 text-gov-navy" />
          About GovAI Productivity Assistant
        </h1>
        <p className="text-gov-muted text-lg">
          A training platform to demonstrate practical AI applications in government administration.
        </p>
      </div>

      {/* Main description */}
      <div className="bg-white rounded-lg border border-gov-border p-6 shadow-gov">
        <h2 className="text-xl font-bold text-gov-charcoal mb-4">What is this application?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          GovAI Productivity Assistant is a purpose-built <strong>government AI training and demonstration platform</strong>. 
          It is designed for use in capacity-building workshops, training sessions and demonstrations for government officers 
          and administrative staff.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          The application is <strong>not</strong> a general-purpose AI tool. It is structured around real government-office 
          workflows to help participants understand, hands-on, how AI can assist with routine administrative tasks.
        </p>
        <p className="text-gray-700 leading-relaxed">
          All sample data used in the application is <strong>synthetic and fictional</strong>. No real government records, 
          citizen data, or confidential information is used or stored.
        </p>
      </div>

      {/* Modules */}
      <div className="bg-white rounded-lg border border-gov-border p-6 shadow-gov">
        <h2 className="text-xl font-bold text-gov-charcoal mb-4">Training Modules</h2>
        <div className="space-y-3">
          {[
            { num: '01', title: 'Official Communication', desc: 'Draft letters, notices, agendas, action points and follow-up communications.' },
            { num: '02', title: 'Document Executive Summary', desc: 'Transform lengthy documents into structured, actionable summaries.' },
            { num: '03', title: 'Citizen Grievance Assistant', desc: 'Categorize, prioritize and respond to citizen complaints efficiently.' },
            { num: '04', title: 'Data Analysis & Briefing', desc: 'Analyze office datasets and generate management briefings.' },
          ].map((m) => (
            <div key={m.num} className="flex items-start gap-3 p-3 bg-gov-bg rounded-lg">
              <span className="px-2 py-1 bg-gov-navy text-white text-xs font-bold rounded">{m.num}</span>
              <div>
                <p className="font-semibold text-gov-charcoal text-sm">{m.title}</p>
                <p className="text-gov-muted text-xs">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="bg-white rounded-lg border border-gov-border p-6 shadow-gov">
        <h2 className="text-xl font-bold text-gov-charcoal mb-4 flex items-center gap-2">
          <Code2 className="w-5 h-5" /> Technology
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Cpu className="w-4 h-4 text-gov-navy" />
              <span className="font-semibold text-sm">Frontend</span>
            </div>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>React 18 + TypeScript</li>
              <li>Vite (build tool)</li>
              <li>Tailwind CSS</li>
              <li>Recharts (charts)</li>
              <li>Lucide React (icons)</li>
            </ul>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-gov-navy" />
              <span className="font-semibold text-sm">Backend</span>
            </div>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>Node.js + Express</li>
              <li>TypeScript</li>
              <li>pdf-parse (PDF)</li>
              <li>mammoth (DOCX)</li>
              <li>papaparse + xlsx</li>
            </ul>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-gov-navy" />
              <span className="font-semibold text-sm">AI Layer</span>
            </div>
            <ul className="text-xs text-gray-600 space-y-1">
              <li>Swappable AI provider</li>
              <li>Mock mode (demo)</li>
              <li>OpenAI-compatible API</li>
              <li>Env-driven config</li>
              <li>No hardcoded keys</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
        <h2 className="text-lg font-bold text-amber-900 mb-3 flex items-center gap-2">
          <Shield className="w-5 h-5" /> Important Disclaimer
        </h2>
        <ul className="space-y-2 text-amber-900 text-sm">
          <li>• This is a training and demonstration tool — not an official government system.</li>
          <li>• All AI-generated output must be reviewed and verified by a qualified officer before official use.</li>
          <li>• No actual government records, citizen data, or confidential documents are used in this application.</li>
          <li>• Sample data is entirely fictional. Any resemblance to actual persons, events, or documents is coincidental.</li>
          <li>• The AI provider is configurable. In Demo Mode, no data is sent to external servers.</li>
          <li>• This application does not generate or display any official government logos, seals, or signatures.</li>
        </ul>
      </div>

      <footer className="text-center text-sm text-gov-muted py-4 border-t border-gov-border">
        <p className="font-medium">GovAI Productivity Assistant v1.0</p>
        <p className="text-xs mt-1">Practical AI Tools for Smarter Government Administration</p>
        <p className="text-xs mt-1">For training and demonstration use only</p>
      </footer>
    </div>
  );
}
