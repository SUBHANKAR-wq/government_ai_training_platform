import React from 'react';
import { Shield, XCircle, CheckCircle, AlertTriangle } from 'lucide-react';

export function ResponsibleAI() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gov-charcoal mb-2 flex items-center gap-3">
          <Shield className="w-8 h-8 text-gov-navy" />
          Responsible AI Guidelines
        </h1>
        <p className="text-gov-muted text-lg">Essential safety rules for using AI in government work.</p>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
        <h2 className="text-xl font-bold text-blue-900 mb-2 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          AI Should Assist, Not Replace
        </h2>
        <p className="text-blue-800">
          Artificial Intelligence is a tool to enhance your productivity by handling routine drafting and summarization. 
          It does not replace administrative judgment, domain expertise, or your responsibility for the final output. 
          Always review, verify, and edit AI-generated content before official use.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border border-red-200 shadow-sm">
          <h3 className="text-lg font-bold text-red-800 mb-4 flex items-center gap-2">
            <XCircle className="w-5 h-5" />
            Never Enter (Red Lines)
          </h3>
          <ul className="space-y-3">
            {[
              "Aadhaar numbers or IDs",
              "Personal phone numbers",
              "Residential addresses",
              "Bank account details",
              "Medical or health records",
              "Classified/Confidential documents",
              "Passwords or credentials",
              "Ongoing tender details before publication"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-700">
                <span className="text-red-500 font-bold mt-0.5">×</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 rounded-lg border border-green-200 shadow-sm">
          <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Always Verify (Review Checklist)
          </h3>
          <ul className="space-y-3">
            {[
              "Names of citizens and officers",
              "Dates, times and deadlines",
              "Financial figures and budgets",
              "Legal provisions and rule numbers",
              "Designations and hierarchy",
              "Geographic locations",
              "Contextual appropriateness",
              "Tone and official protocol"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-700">
                <span className="text-green-500 font-bold mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg border border-gov-border shadow-sm">
        <h3 className="text-xl font-bold text-gov-charcoal mb-4">10 AI Safety Rules</h3>
        <ol className="space-y-4 list-decimal pl-5 text-gray-700">
          <li className="pl-2"><strong>Human-in-the-loop:</strong> You are responsible for the final output. AI only provides a draft.</li>
          <li className="pl-2"><strong>Data Anonymization:</strong> Mask personal identifiable information (PII) before prompting.</li>
          <li className="pl-2"><strong>Fact-checking:</strong> AI can "hallucinate" or invent facts. Verify all factual claims against original documents.</li>
          <li className="pl-2"><strong>No Policy Decisions:</strong> Do not ask AI to make policy decisions or judgments on complex administrative matters.</li>
          <li className="pl-2"><strong>Clear Context:</strong> Provide clear context, roles, and constraints in your prompts for better results.</li>
          <li className="pl-2"><strong>Rule Verification:</strong> If AI cites a rule or act, verify it manually before including it in official communication.</li>
          <li className="pl-2"><strong>Neutral Tone:</strong> Ensure the AI output maintains the formal, objective tone required for government work.</li>
          <li className="pl-2"><strong>Iterative Refinement:</strong> Don't accept the first draft if it's not perfect. Refine your prompt and try again.</li>
          <li className="pl-2"><strong>Security Awareness:</strong> Treat public AI models as public spaces. Do not share sensitive data.</li>
          <li className="pl-2"><strong>Continuous Learning:</strong> Share successful prompts and techniques with colleagues to build institutional knowledge.</li>
        </ol>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h3 className="text-lg font-bold text-gray-800 mb-2">Privacy Architecture Notes</h3>
        <p className="text-sm text-gray-600">
          This GovAI Productivity Assistant is designed with privacy in mind. When deployed in API mode, it connects to secure, enterprise-grade AI endpoints. In Demo mode, it simulates responses locally without sending your data to any external server. Regardless of the mode, always follow the data sanitization practices outlined above.
        </p>
      </div>
    </div>
  );
}
