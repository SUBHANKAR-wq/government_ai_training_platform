import React, { useState } from 'react';
import { 
  Upload, FileText, File, AlertCircle, Calendar, Users, 
  CheckSquare, Activity, CheckCircle2, ChevronRight, Play
} from 'lucide-react';
import { ModuleHeader } from '../../components/common/ModuleHeader';
import { AIProcessingIndicator } from '../../components/common/AIProcessingIndicator';
import { WhatAIDid } from '../../components/common/WhatAIDid';
import { PromptPanel } from '../../components/common/PromptPanel';
import { ResponsibleAIAlert } from '../../components/common/ResponsibleAIAlert';
import { AuditFooter } from '../../components/common/AuditFooter';
import { CopyButton } from '../../components/common/CopyButton';
import { DownloadButton } from '../../components/common/DownloadButton';
import { PrivacyNotice } from '../../components/common/PrivacyNotice';
import { summaryAPI } from '../../services/api';
import { DocumentAnalysis } from '../../types';
import toast from 'react-hot-toast';

const SAMPLE_GOV_ORDER = `GOVERNMENT OF ODISHA
OFFICE OF THE DISTRICT COLLECTOR, GANJAM DISTRICT

⚠ TRAINING SAMPLE — NOT AN ACTUAL GOVERNMENT ORDER ⚠

Circular No. [TRNG-2024-Q3-001]
Date: September 15, 2024

SUBJECT: Submission of Quarterly Departmental Performance Reports for the Third Quarter (Q3) of Financial Year 2024-25

To,
All Heads of Departments
Ganjam District

Sir/Madam,

In exercise of the powers vested under the provisions of the Odisha Government (General Administration) Instructions, and in pursuance of directives received from the State Government, all Heads of Departments under Ganjam District are hereby directed to submit their Quarterly Performance Reports for the Third Quarter (Q3) of Financial Year 2024-25.

The report must be submitted by 31st October 2024 without fail.

The Performance Report must include the following components:
1. Target vs. Achievement data for all departmental programmes and schemes.
2. Status of pending cases, applications and grievances as on 30th September 2024.
3. Current staffing status — sanctioned posts vs. filled posts.
4. Budget utilization statement for Q3 2024-25.
5. Key challenges faced during Q3 and proposed corrective actions.

The report must be submitted in the prescribed format available on the District portal. Departments are required to submit both a soft copy (via email to collectorganjam@nic.in) and a hard copy to the District Office.

Departments failing to submit the report by the prescribed deadline will be subject to administrative review, and the matter will be reported to the Principal Secretary of the respective department.

All concerned Heads of Departments are requested to treat this as a priority matter.

By Order of the District Collector,

[Authorized Signatory]
Additional District Magistrate / District Planning Officer
Office of the District Collector, Ganjam

Distribution:
- All Heads of Departments, Ganjam
- District Collector's Office File

---
[This is a synthetic training document. Any resemblance to actual government orders is coincidental.]`;

export function SummaryModule() {
  const [inputMethod, setInputMethod] = useState<'upload' | 'paste' | 'sample'>('upload');
  const [pastedText, setPastedText] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [analysis, setAnalysis] = useState<DocumentAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [trainingMode, setTrainingMode] = useState(true);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setUploadedFile(e.target.files[0]);
      setError(null);
    }
  };

  const processAnalysis = async () => {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    
    try {
      let response;
      if (inputMethod === 'paste') {
        if (!pastedText.trim()) throw new Error('Please enter some text to analyze.');
        response = await summaryAPI.analyzeText(pastedText);
      } else if (inputMethod === 'sample') {
        response = await summaryAPI.analyzeText(SAMPLE_GOV_ORDER);
      } else {
        if (!uploadedFile) throw new Error('Please select a file to upload.');
        setIsExtracting(true);
        response = await summaryAPI.uploadDocument(uploadedFile);
        setIsExtracting(false);
      }

      setAnalysis(response.data);
      toast.success('Document analyzed successfully');
    } catch (err: any) {
      setError(err.message || 'Failed to process document. Please try again.');
      toast.error('Analysis failed');
      setIsExtracting(false);
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setAnalysis(null);
    setPastedText('');
    setUploadedFile(null);
    setError(null);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <ModuleHeader 
        number="M2"
        title="Document Executive Summary"
        description="Instantly extract key provisions, deadlines, and action items from lengthy government orders."
        trainingMode={trainingMode}
        onToggleTraining={() => setTrainingMode(!trainingMode)}
      />

      {trainingMode && (
        <div className="mb-6 bg-gov-navy/5 border border-gov-navy/20 rounded-lg p-4">
          <h3 className="text-sm font-bold text-gov-navy mb-2 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Training Scenario
          </h3>
          <ul className="text-sm text-gray-700 space-y-1 list-disc pl-5">
            <li><strong>Scenario:</strong> Your office has received a lengthy government circular.</li>
            <li><strong>Objective:</strong> Extract the key actionable information without reading the entire document.</li>
            <li><strong>Step 1:</strong> Upload or paste the document (or use the sample)</li>
            <li><strong>Step 2:</strong> AI extracts the summary, provisions and required actions</li>
            <li><strong>Step 3:</strong> Review the extracted information carefully</li>
            <li><strong>Step 4:</strong> Always verify important provisions against the original document before taking action</li>
          </ul>
        </div>
      )}

      {error && (
        <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm">
          {error}
        </div>
      )}

      {!analysis && !isLoading && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setInputMethod('upload')}
              className={`flex-1 py-4 text-sm font-medium border-b-2 transition-colors ${inputMethod === 'upload' ? 'border-gov-navy text-gov-navy bg-gov-navy/5' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
            >
              <Upload className="w-4 h-4 inline-block mr-2" />
              Upload Document
            </button>
            <button
              onClick={() => setInputMethod('paste')}
              className={`flex-1 py-4 text-sm font-medium border-b-2 transition-colors ${inputMethod === 'paste' ? 'border-gov-navy text-gov-navy bg-gov-navy/5' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
            >
              <FileText className="w-4 h-4 inline-block mr-2" />
              Paste Text
            </button>
            <button
              onClick={() => setInputMethod('sample')}
              className={`flex-1 py-4 text-sm font-medium border-b-2 transition-colors ${inputMethod === 'sample' ? 'border-amber-500 text-amber-700 bg-amber-50' : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
            >
              <Play className="w-4 h-4 inline-block mr-2" />
              Use Sample Order
            </button>
          </div>

          <div className="p-6">
            <PrivacyNotice message="Do not upload actual restricted or confidential government documents into a public AI service. Use anonymized documents, publicly available orders, or the provided training sample for demonstrations." requireAcknowledge />

            {inputMethod === 'upload' && (
              <div className="mt-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:bg-gray-50 transition-colors">
                  <input
                    type="file"
                    id="file-upload"
                    className="hidden"
                    accept=".pdf,.docx,.txt"
                    onChange={handleFileUpload}
                  />
                  <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                    <File className="w-12 h-12 text-gray-400 mb-4" />
                    <span className="text-sm font-medium text-gov-navy hover:text-gov-navy-light">
                      Click to browse or drag and drop
                    </span>
                    <span className="text-xs text-gray-500 mt-2">
                      PDF, DOCX, TXT up to 10MB
                    </span>
                  </label>
                  {uploadedFile && (
                    <div className="mt-4 p-2 bg-green-50 border border-green-200 text-green-700 rounded text-sm flex justify-center items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      {uploadedFile.name} ({(uploadedFile.size / 1024 / 1024).toFixed(2)} MB)
                    </div>
                  )}
                </div>
                <div className="mt-6">
                  <button
                    onClick={processAnalysis}
                    disabled={!uploadedFile}
                    className={`w-full py-3 rounded-lg font-bold text-white transition-colors ${uploadedFile ? 'bg-gov-navy hover:bg-gov-navy/90' : 'bg-gray-300 cursor-not-allowed'}`}
                  >
                    Analyze Document
                  </button>
                </div>
              </div>
            )}

            {inputMethod === 'paste' && (
              <div className="mt-4">
                <textarea
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste government order or document text here..."
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-navy focus:border-transparent min-h-[200px]"
                  rows={8}
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-gray-500">{pastedText.length} characters</span>
                  <button
                    onClick={processAnalysis}
                    disabled={!pastedText.trim()}
                    className={`px-6 py-3 rounded-lg font-bold text-white transition-colors ${pastedText.trim() ? 'bg-gov-navy hover:bg-gov-navy/90' : 'bg-gray-300 cursor-not-allowed'}`}
                  >
                    Analyze Text
                  </button>
                </div>
              </div>
            )}

            {inputMethod === 'sample' && (
              <div className="mt-4">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4 text-xs font-mono whitespace-pre-wrap text-gray-700 max-h-[300px] overflow-y-auto">
                  {SAMPLE_GOV_ORDER}
                </div>
                <button
                  onClick={processAnalysis}
                  className="w-full py-3 rounded-lg font-bold text-white bg-amber-600 hover:bg-amber-700 transition-colors"
                >
                  Analyze Sample
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {(isLoading || isExtracting) && (
        <div className="mt-8">
          <AIProcessingIndicator 
            show={true} 
            message={isExtracting ? "Reading and extracting document text..." : "Analyzing document structure and provisions..."} 
          />
        </div>
      )}

      {analysis && !isLoading && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-xs text-gray-500 mb-1">Document Type</div>
              <div className="font-bold text-gov-charcoal">{analysis.documentType || 'Unknown'}</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-xs text-gray-500 mb-1">Issuing Authority</div>
              <div className="font-bold text-gov-charcoal truncate" title={analysis.issuingAuthority}>{analysis.issuingAuthority || 'Unknown'}</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-xs text-gray-500 mb-1">Date</div>
              <div className="font-bold text-gov-charcoal">{analysis.date || 'Not specified'}</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-xs text-gray-500 mb-1">Effective From</div>
              <div className="font-bold text-gov-charcoal">{analysis.effectiveFrom || 'Not specified'}</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-xs text-gray-500 mb-1 flex items-center gap-1"><Calendar className="w-3 h-3" /> Deadline</div>
              <div className={`font-bold ${analysis.deadline && analysis.deadline.toLowerCase() !== 'not specified' ? 'text-red-600' : 'text-gov-charcoal'}`}>{analysis.deadline || 'None specified'}</div>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <div className="text-xs text-gray-500 mb-1">Priority Assessment</div>
              <div className={`inline-flex px-2 py-1 rounded text-xs font-bold border ${getPriorityColor(analysis.priority || 'Medium')}`}>
                {analysis.priority || 'Medium'}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gov-navy/5 px-6 py-3 border-b border-gray-200 flex justify-between items-center">
              <h3 className="font-bold text-gov-navy flex items-center gap-2">
                <FileText className="w-4 h-4" /> Executive Summary
              </h3>
              <div className="flex gap-2">
                <CopyButton text={analysis.summary} label="Copy Summary" />
                <DownloadButton content={JSON.stringify(analysis, null, 2)} filename="document-analysis" />
              </div>
            </div>
            <div className="p-6 text-gray-800 leading-relaxed">
              {analysis.summary}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
                <h3 className="font-bold text-gov-charcoal flex items-center gap-2">
                  <ChevronRight className="w-4 h-4 text-gov-saffron" /> Important Provisions
                </h3>
              </div>
              <div className="p-6">
                {analysis.provisions && analysis.provisions.length > 0 ? (
                  <ul className="space-y-3">
                    {analysis.provisions.map((provision, idx) => (
                      <li key={idx} className="p-3 bg-gray-50 border border-gray-100 rounded text-sm text-gray-700">
                        {provision}
                        <div className="mt-2 text-xs text-gray-400 font-mono flex justify-end items-center gap-1">
                           Source: Document body — Verify against original.
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-500 italic">No specific provisions extracted.</p>
                )}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
                <h3 className="font-bold text-gov-charcoal flex items-center gap-2">
                  <CheckSquare className="w-4 h-4 text-gov-saffron" /> Required Actions Checklist
                </h3>
              </div>
              <div className="p-6">
                {analysis.actions && analysis.actions.length > 0 ? (
                  <ul className="space-y-3">
                    {analysis.actions.map((action, idx) => (
                      <li key={idx} className="flex items-start gap-3 p-2 hover:bg-gray-50 rounded">
                        <div className="w-5 h-5 rounded border border-gray-300 bg-white flex-shrink-0 mt-0.5"></div>
                        <span className="text-sm text-gray-700">{action.task || (typeof action === 'string' ? action : 'Unknown action')}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-500 italic">No specific actions identified.</p>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
              <h4 className="font-bold text-sm text-gov-charcoal flex items-center gap-2 mb-4 border-b pb-2">
                <Users className="w-4 h-4 text-blue-500" /> Applicable To
              </h4>
              <ul className="space-y-2">
                {analysis.departments?.map((dept, idx) => (
                  <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    {dept}
                  </li>
                ))}
                {(!analysis.departments || analysis.departments.length === 0) && (
                  <li className="text-sm text-gray-400 italic">No specific departments listed</li>
                )}
              </ul>
            </div>

            <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
              <h4 className="font-bold text-sm text-gov-charcoal flex items-center gap-2 mb-4 border-b pb-2">
                <Calendar className="w-4 h-4 text-purple-500" /> Key Dates & Deadlines
              </h4>
              <ul className="space-y-2">
                {analysis.deadlines?.map((deadline, idx) => (
                  <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                    {deadline}
                  </li>
                ))}
                {(!analysis.deadlines || analysis.deadlines.length === 0) && (
                  <li className="text-sm text-gray-400 italic">No specific deadlines listed</li>
                )}
              </ul>
            </div>

            <div className="bg-amber-50 p-5 rounded-lg shadow-sm border border-amber-200">
              <h4 className="font-bold text-sm text-amber-800 flex items-center gap-2 mb-4 border-b border-amber-200 pb-2">
                <Activity className="w-4 h-4 text-amber-600" /> Risks / Attention Required
              </h4>
              <ul className="space-y-2">
                {analysis.risks?.map((risk, idx) => (
                  <li key={idx} className="text-sm text-amber-700 flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0"></span>
                    <span>{risk}</span>
                  </li>
                ))}
                {(!analysis.risks || analysis.risks.length === 0) && (
                  <li className="text-sm text-amber-600/70 italic">No specific risks identified</li>
                )}
              </ul>
            </div>
          </div>

          <WhatAIDid steps={[
            "Identified the document type and issuing authority",
            "Extracted key provisions from the document body",
            "Identified deadlines mentioned in the document",
            "Determined which departments/officers are responsible for action",
            "Assessed document priority based on content and language",
            "Created an action checklist from the identified requirements"
          ]} />

          <PromptPanel prompt={`Analyze the provided government document text and extract the following into structured data:
- Document Type, Issuing Authority, Date, Effective Date, Deadline
- Priority Level (High/Medium/Low based on urgency language)
- Executive Summary (1 paragraph)
- Key Provisions (List of essential rules or directives)
- Applicable Departments/Officers
- Required Actions (Task list)
- Deadlines mentioned in text
- Risks or points requiring special attention

If a field cannot be determined, return "Not specified".`} />

          <ResponsibleAIAlert />
          <AuditFooter />

          <div className="pt-4 flex justify-center">
            <button
              onClick={reset}
              className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-md transition-colors"
            >
              Analyze Another Document
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
