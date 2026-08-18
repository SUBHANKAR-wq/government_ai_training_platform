import React from 'react';
import { GraduationCap, ArrowRight, CheckCircle2, Lightbulb, Monitor, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const steps = [
  {
    number: '01',
    title: 'Open the Dashboard',
    desc: 'Start at the dashboard and review the 4 training modules available. Read the module cards to understand what each module does.',
    color: 'bg-blue-100 text-blue-700'
  },
  {
    number: '02',
    title: 'Review Responsible AI Guidelines',
    desc: 'Before using any module, read the Responsible AI page. Understand what information should never be entered into an AI tool.',
    color: 'bg-red-100 text-red-700'
  },
  {
    number: '03',
    title: 'Module 1 — Official Communication',
    desc: 'Click "Try Sample" to fill the form with sample meeting data. Select "Generate Complete Package" and review all 5 outputs: Letter, Notice, Agenda, Action Points, Follow-up.',
    color: 'bg-indigo-100 text-indigo-700'
  },
  {
    number: '04',
    title: 'Module 2 — Executive Summary',
    desc: 'Click "Sample Government Order" to load a fictional circular. Click "Analyze Sample" and review how AI extracts provisions, actions, deadlines and risks.',
    color: 'bg-emerald-100 text-emerald-700'
  },
  {
    number: '05',
    title: 'Module 3 — Citizen Grievance',
    desc: 'Acknowledge the privacy notice. Click "Use Sample Data" to load 3 fictional complaints. Click "Process Grievances" and explore each complaint\'s categorization, priority and draft response.',
    color: 'bg-purple-100 text-purple-700'
  },
  {
    number: '06',
    title: 'Module 4 — Data Analysis',
    desc: 'Click "Load Sample Dataset" and preview the data table. Select "Management Briefing" and click Analyze. Review the charts, trends and management briefing sections.',
    color: 'bg-amber-100 text-amber-700'
  },
  {
    number: '07',
    title: 'Explore Prompt Transparency',
    desc: 'In each module, after generating output, click "View AI Prompt" to see the actual prompt being used. This is one of the key training elements.',
    color: 'bg-teal-100 text-teal-700'
  },
  {
    number: '08',
    title: 'Try with Your Own Information',
    desc: 'Use the forms with real (but non-sensitive) office scenarios from your own work. Understand where AI helps and where human judgment is essential.',
    color: 'bg-gray-100 text-gray-700'
  }
];

const tips = [
  {
    icon: Monitor,
    title: 'For Trainers',
    tip: 'Use "Try Sample" in every module to demonstrate without requiring participants to type. The pre-loaded data is designed to produce impressive, realistic output.'
  },
  {
    icon: Users,
    title: 'For Participants',
    tip: 'Focus on the "What AI Did" and "View AI Prompt" sections. Understanding how AI processes your input is more valuable than the output itself.'
  },
  {
    icon: Lightbulb,
    title: 'Better Prompts',
    tip: 'The most important skill is learning to give AI clear, specific information. More context = better output. Read the Prompt Learning Panel in each module.'
  }
];

export function TrainingGuide() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gov-charcoal mb-2 flex items-center gap-3">
          <GraduationCap className="w-8 h-8 text-gov-navy" />
          Training Guide
        </h1>
        <p className="text-gov-muted text-lg">
          A step-by-step guide to get the most from GovAI Productivity Assistant training sessions.
        </p>
      </div>

      {/* Key Message */}
      <div className="bg-gov-navy text-white p-6 rounded-xl">
        <h2 className="text-xl font-bold mb-3">Before You Begin</h2>
        <p className="text-blue-100 leading-relaxed">
          This application is a <strong>training and demonstration tool</strong>. The goal is not just to generate documents — 
          it is to understand <em>how</em> AI works, <em>where</em> it helps, and <em>where</em> human judgment is irreplaceable.
          Always treat AI output as a <strong>first draft</strong>, not a final product.
        </p>
      </div>

      {/* Training Steps */}
      <div>
        <h2 className="text-xl font-bold text-gov-charcoal mb-6">Recommended Training Flow</h2>
        <div className="space-y-4">
          {steps.map((step) => (
            <div key={step.number} className="bg-white rounded-lg border border-gov-border p-5 flex gap-4 shadow-gov hover:shadow-gov-md transition-shadow">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${step.color}`}>
                {step.number}
              </div>
              <div>
                <h3 className="font-bold text-gov-charcoal mb-1">{step.title}</h3>
                <p className="text-gov-muted text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div>
        <h2 className="text-xl font-bold text-gov-charcoal mb-6">Training Tips</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {tips.map((tip) => (
            <div key={tip.title} className="bg-white rounded-lg border border-gov-border p-5 shadow-gov">
              <div className="flex items-center gap-2 mb-3">
                <tip.icon className="w-5 h-5 text-gov-navy" />
                <h3 className="font-bold text-gov-charcoal">{tip.title}</h3>
              </div>
              <p className="text-gov-muted text-sm leading-relaxed">{tip.tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Key Learning Points */}
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
        <h2 className="text-lg font-bold text-amber-900 mb-4">Key Learning Points for All Participants</h2>
        <ul className="space-y-2">
          {[
            'AI is a productivity tool — it automates repetitive drafting, not decision-making.',
            'The quality of AI output depends on the quality of your input (prompt quality).',
            'Every AI output must be reviewed, verified and edited before official use.',
            'Sensitive and personal information must never be entered into a public AI service.',
            'AI can make mistakes — it can "hallucinate" facts, dates and rules. Always verify.',
            'Effective use of AI is a skill that improves with practice and good prompting habits.',
            'Record successful prompts and share them with colleagues to build office knowledge.'
          ].map((point, i) => (
            <li key={i} className="flex items-start gap-2 text-amber-900 text-sm">
              <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              {point}
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="text-center py-4">
        <p className="text-gov-muted mb-4">Ready to begin? Start with Module 1.</p>
        <Link
          to="/communication"
          className="inline-flex items-center gap-2 gov-btn-primary px-6 py-3 text-base"
        >
          Start with Module 1 — Official Communication
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
