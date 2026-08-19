import React, { useState, useRef } from 'react';
import { 
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip as RechartsTooltip, Legend, ResponsiveContainer 
} from 'recharts';
import { Upload, FileText, AlertCircle, Play } from 'lucide-react';
import { toast } from 'react-hot-toast';

import { ModuleHeader } from '../../components/common/ModuleHeader';
import { AIProcessingIndicator } from '../../components/common/AIProcessingIndicator';
import { CopyButton } from '../../components/common/CopyButton';
import { DownloadButton } from '../../components/common/DownloadButton';
import { WhatAIDid } from '../../components/common/WhatAIDid';
import { PromptPanel } from '../../components/common/PromptPanel';
import { ResponsibleAIAlert } from '../../components/common/ResponsibleAIAlert';
import { AuditFooter } from '../../components/common/AuditFooter';
import { analysisAPI } from '../../services/api';
import { DataAnalysis } from '../../types';

const SAMPLE_CSV = `Case ID,Department,Category,Received Date,Status,Priority,Assigned Officer,Resolution Date,Days Pending
GJ-2024-001,Revenue,Revenue/Land,2024-04-05,Resolved,Medium,Officer A,2024-04-20,0
GJ-2024-002,Municipal,Municipal Services,2024-04-07,Pending,High,Officer B,,45
GJ-2024-003,PWD,Roads,2024-04-10,Resolved,High,Officer C,2024-04-25,0
GJ-2024-004,Revenue,Revenue/Land,2024-04-12,Open,Medium,Officer A,,38
GJ-2024-005,Health,Health Services,2024-04-15,Resolved,Low,Officer D,2024-05-01,0
GJ-2024-006,Revenue,Revenue/Land,2024-04-18,Open,High,Officer B,,32
GJ-2024-007,Municipal,Water Supply,2024-04-20,Pending,High,Officer E,,30
GJ-2024-008,Social Welfare,Pension,2024-04-22,Resolved,High,Officer F,2024-05-05,0
GJ-2024-009,Revenue,Revenue/Land,2024-04-25,Open,Medium,Officer A,,25
GJ-2024-010,Municipal,Roads,2024-04-28,Pending,Medium,Officer C,,22
GJ-2024-011,Education,Education,2024-05-01,Resolved,Low,Officer G,2024-05-15,0
GJ-2024-012,Revenue,Revenue/Land,2024-05-03,Open,High,Officer B,,17
GJ-2024-013,Municipal,Municipal Services,2024-05-05,Pending,Medium,Officer E,,15
GJ-2024-014,Social Welfare,Pension,2024-05-08,Open,High,Officer F,,12
GJ-2024-015,Revenue,Revenue/Land,2024-05-10,Pending,Medium,Officer A,,10
GJ-2024-016,PWD,Roads,2024-05-12,Resolved,Low,Officer C,2024-05-20,0
GJ-2024-017,Municipal,Water Supply,2024-05-15,Open,High,Officer D,,8
GJ-2024-018,Revenue,Certificate/Documentation,2024-05-18,Resolved,Low,Officer G,2024-05-25,0
GJ-2024-019,Revenue,Revenue/Land,2024-05-20,Open,Medium,Officer B,,5
GJ-2024-020,Municipal,Municipal Services,2024-05-22,Pending,Medium,Officer E,,3
GJ-2024-021,Revenue,Revenue/Land,2024-06-01,Open,High,Officer A,,90
GJ-2024-022,Municipal,Roads,2024-06-03,Open,High,Officer C,,88
GJ-2024-023,Social Welfare,Pension,2024-06-05,Pending,High,Officer F,,86
GJ-2024-024,Revenue,Revenue/Land,2024-06-08,Open,Medium,Officer B,,83
GJ-2024-025,Municipal,Water Supply,2024-06-10,Resolved,High,Officer D,2024-06-30,0
GJ-2024-026,Education,Education,2024-06-12,Resolved,Low,Officer G,2024-07-01,0
GJ-2024-027,Revenue,Revenue/Land,2024-06-15,Open,High,Officer A,,76
GJ-2024-028,Municipal,Municipal Services,2024-06-18,Pending,Medium,Officer E,,73
GJ-2024-029,PWD,Roads,2024-06-20,Open,Medium,Officer C,,71
GJ-2024-030,Revenue,Certificate/Documentation,2024-06-22,Resolved,Low,Officer G,2024-07-05,0`;

const ANALYSIS_TYPES = [
  { id: 'management', label: 'Management Briefing', icon: '⭐' },
  { id: 'top3', label: 'Top 3 Categories', icon: '📊' },
  { id: 'pending', label: 'Pending Cases', icon: '⏳' },
  { id: 'trends', label: 'Monthly Trends', icon: '📈' },
  { id: 'performance', label: 'Department Performance', icon: '🏢' },
  { id: 'highPriority', label: 'High Priority Cases', icon: '🚨' },
  { id: 'longestPending', label: 'Longest Pending Cases', icon: '📅' },
  { id: 'attention', label: 'Areas Requiring Attention', icon: '⚠️' }
];

const COLORS = ['#1e3a5f', '#d4a017', '#2e7d32', '#ef4444', '#8b5cf6', '#06b6d4'];
const PRIORITY_COLORS: Record<string, string> = { High: '#ef4444', Medium: '#d4a017', Low: '#2e7d32' };
const STATUS_COLORS: Record<string, string> = { Resolved: '#2e7d32', Closed: '#6b7280', Open: '#ef4444', Pending: '#d4a017' };

interface DataPreview {
  fileName: string;
  rows: number;
  columns: number;
  columnNames: string[];
  previewRows: any[];
  missingValues: Record<string, number> | number;
}

function getTotalMissing(mv: Record<string, number> | number): number {
  if (typeof mv === 'number') return mv;
  return Object.values(mv).reduce((a, b) => a + b, 0);
}

function safeStr(val: unknown): string {
  if (val === null || val === undefined) return '-';
  if (typeof val === 'object') return JSON.stringify(val);
  return String(val);
}

export function AnalysisModule() {
  const [inputMethod, setInputMethod] = useState<'upload' | 'paste' | 'sample'>('upload');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [pastedData, setPastedData] = useState<string>('');
  const [preview, setPreview] = useState<DataPreview | null>(null);
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<DataAnalysis | null>(null);
  const [selectedAnalysisType, setSelectedAnalysisType] = useState('management');
  const [customPrompt, setCustomPrompt] = useState('Analyze this data and identify the top three categories, pending cases, trends and areas requiring attention.');
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setUploadedFile(file);
    setIsPreviewLoading(true);
    setError(null);
    try {
      const response = await analysisAPI.preview(file);
      setPreview(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to preview file');
      toast.error('Failed to parse file');
    } finally {
      setIsPreviewLoading(false);
    }
  };

  const handlePastePreview = async () => {
    if (!pastedData.trim()) return;
    setIsPreviewLoading(true);
    setError(null);
    try {
      const response = await analysisAPI.previewPasted(pastedData);
      setPreview(response.data);
    } catch (err: any) {
      setError(err.message || 'Failed to preview pasted data');
      toast.error('Failed to parse data');
    } finally {
      setIsPreviewLoading(false);
    }
  };

  const loadSample = async () => {
    setIsPreviewLoading(true);
    setError(null);
    try {
      const response = await analysisAPI.previewPasted(SAMPLE_CSV);
      setPreview({ ...response.data, fileName: 'sample_dataset.csv' });
      setInputMethod('sample');
    } catch (err: any) {
      setError(err.message || 'Failed to load sample');
      toast.error('Failed to load sample');
    } finally {
      setIsPreviewLoading(false);
    }
  };

  const analyzeData = async () => {
    if (!preview) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const payload = {
        data: preview.previewRows,
        columns: preview.columnNames,
        analysisType: selectedAnalysisType,
        customPrompt
      };
      const response = await analysisAPI.analyze(payload);
      setAnalysis(response.data);
      toast.success('Analysis complete');
    } catch (err: any) {
      setError(err.message || 'Failed to analyze data');
      toast.error('Error during analysis');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetAll = () => {
    setPreview(null);
    setAnalysis(null);
    setUploadedFile(null);
    setPastedData('');
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const getBriefingText = () => {
    if (!analysis) return '';
    return `MANAGEMENT BRIEFING
Date Range: ${analysis.overview.dateRange}
Total Records: ${analysis.overview.totalRecords}

KEY FINDINGS
${analysis.managementBriefing.keyFindings.map(i => '- ' + i).join('\n')}

AREAS REQUIRING ATTENTION
${analysis.managementBriefing.areasRequiringAttention.map(i => '- ' + i).join('\n')}

SUGGESTED FOLLOW-UP
${analysis.managementBriefing.suggestedFollowUp.map(i => '- ' + i).join('\n')}`;
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <ModuleHeader 
        number="Module 4" 
        title="Data Analysis & Management Briefing" 
        description="Upload CSV/Excel data to quickly generate insights, trends and management briefings." 
        trainingMode={true} 
      />

      <div className="bg-white p-4 rounded-lg border border-gov-border shadow-sm mb-6">
        <h3 className="font-bold text-gov-charcoal mb-2">Training Mode</h3>
        <ul className="text-sm text-gov-muted space-y-1">
          <li><strong>Scenario:</strong> Your department has a case management dataset and needs a quick overview for a management meeting.</li>
          <li><strong>Objective:</strong> Turn raw data into an actionable management briefing in minutes.</li>
          <li><strong>Step 1:</strong> Upload or load the dataset (or use the sample)</li>
          <li><strong>Step 2:</strong> Preview the data to verify it loaded correctly</li>
          <li><strong>Step 3:</strong> Select the type of analysis and click Analyze</li>
          <li><strong>Step 4:</strong> Review the briefing — distinguish what is observed data vs. AI suggestions</li>
        </ul>
      </div>

      {!analysis && !isAnalyzing && (
        <div className="space-y-6">
          <div className="flex border-b border-gray-200">
            <button onClick={() => setInputMethod('upload')} className={`px-4 py-2 font-medium text-sm ${inputMethod === 'upload' ? 'text-gov-navy border-b-2 border-gov-navy' : 'text-gray-500 hover:text-gray-700'}`}>Upload File</button>
            <button onClick={() => setInputMethod('paste')} className={`px-4 py-2 font-medium text-sm ${inputMethod === 'paste' ? 'text-gov-navy border-b-2 border-gov-navy' : 'text-gray-500 hover:text-gray-700'}`}>Paste Data</button>
            <button onClick={() => setInputMethod('sample')} className={`px-4 py-2 font-medium text-sm ${inputMethod === 'sample' ? 'text-gov-navy border-b-2 border-gov-navy' : 'text-gray-500 hover:text-gray-700'}`}>Sample Dataset</button>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gov-border shadow-sm">
            {inputMethod === 'upload' && (
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:bg-gray-50 transition-colors">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gov-charcoal font-medium mb-2">Drag & drop your file here, or click to browse</p>
                <p className="text-xs text-gray-500 mb-4">Accepts .csv, .xlsx, .xls</p>
                <input type="file" accept=".csv,.xlsx,.xls" className="hidden" ref={fileInputRef} onChange={handleFileUpload} />
                <button onClick={() => fileInputRef.current?.click()} className="px-4 py-2 bg-gov-navy text-white text-sm font-medium rounded hover:bg-gov-navy-light">
                  Select File
                </button>
              </div>
            )}

            {inputMethod === 'paste' && (
              <div className="space-y-4">
                <textarea 
                  rows={8} 
                  placeholder="Paste your CSV data here..." 
                  value={pastedData}
                  onChange={(e) => setPastedData(e.target.value)}
                  className="w-full p-4 border border-gray-300 rounded font-mono text-sm focus:ring-2 focus:ring-gov-navy"
                />
                <button onClick={handlePastePreview} disabled={!pastedData.trim() || isPreviewLoading} className="px-4 py-2 bg-gov-navy text-white text-sm font-medium rounded hover:bg-gov-navy-light disabled:opacity-50">
                  Load Preview
                </button>
              </div>
            )}

            {inputMethod === 'sample' && (
              <div className="text-center py-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-800 rounded-full text-sm font-medium mb-4">
                  <AlertCircle className="w-4 h-4" />
                  Synthetic Training Data — Not real government records
                </div>
                <p className="text-gray-600 max-w-md mx-auto mb-6">Load a pre-configured sample dataset containing case management records to explore the analysis features.</p>
                <button onClick={loadSample} disabled={isPreviewLoading} className="px-6 py-2 bg-gov-navy text-white font-medium rounded hover:bg-gov-navy-light disabled:opacity-50">
                  Load Sample Dataset
                </button>
              </div>
            )}
          </div>

          {isPreviewLoading && <AIProcessingIndicator show={true} message="Loading and parsing data..." />}

          {preview && (
            <div className="bg-white p-6 rounded-lg border border-gov-border shadow-sm space-y-6 animate-in fade-in">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-200 pb-4">
                <div>
                  <h3 className="font-bold text-gov-charcoal flex items-center gap-2">
                    <FileText className="w-5 h-5 text-gov-navy" />
                    Data Preview: {preview.fileName}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {preview.rows} rows • {preview.columns} columns • {getTotalMissing(preview.missingValues)} missing values
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto border border-gray-200 rounded">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      {preview.columnNames.map((col, idx) => (
                        <th key={idx} className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {preview.previewRows.slice(0, 10).map((row, rIdx) => (
                      <tr key={rIdx}>
                        {preview.columnNames.map((col, cIdx) => (
                          <td key={cIdx} className="px-4 py-2 text-gray-700 whitespace-nowrap">
                            {safeStr(row[col])}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-gray-400 text-center italic">Showing first 10 rows only</p>

              <div>
                <h4 className="font-medium text-sm text-gov-charcoal mb-3">Select Analysis Focus</h4>
                <div className="flex flex-wrap gap-2 mb-4">
                  {ANALYSIS_TYPES.map(type => (
                    <button
                      key={type.id}
                      onClick={() => setSelectedAnalysisType(type.id)}
                      className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors flex items-center gap-2
                        ${selectedAnalysisType === type.id 
                          ? 'bg-gov-navy text-white border-gov-navy' 
                          : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}
                    >
                      <span>{type.icon}</span> {type.label}
                    </button>
                  ))}
                </div>
                
                <details className="mt-4">
                  <summary className="text-sm font-medium text-gov-navy cursor-pointer hover:underline">Custom Prompt Instructions</summary>
                  <div className="mt-2 p-3 bg-gray-50 rounded border border-gray-200">
                    <label htmlFor="customPrompt" className="sr-only">Custom Prompt</label>
                    <textarea 
                      id="customPrompt"
                      value={customPrompt}
                      onChange={(e) => setCustomPrompt(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-gov-navy"
                      rows={2}
                    />
                  </div>
                </details>
              </div>

              <div className="flex justify-center pt-4">
                <button onClick={analyzeData} className="px-8 py-3 bg-gov-saffron text-gov-navy font-bold rounded-lg hover:bg-amber-500 text-lg transition-colors flex items-center gap-2 shadow-sm">
                  <Play className="w-5 h-5 fill-current" /> Analyze Dataset
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {isAnalyzing && <AIProcessingIndicator show={true} message="Analyzing patterns and pending cases..." />}

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-lg border border-red-200">
          {error}
        </div>
      )}

      {analysis && (
        <div className="space-y-6 animate-in fade-in">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 text-center">
              <p className="text-sm text-gray-500">Total Records</p>
              <p className="text-2xl font-bold text-gov-charcoal">{analysis.overview.totalRecords}</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 text-center">
              <p className="text-sm text-gray-500">Total Columns</p>
              <p className="text-2xl font-bold text-gov-charcoal">{analysis.overview.totalColumns}</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-amber-200 text-center">
              <p className="text-sm text-amber-600">Missing Values</p>
              <p className="text-2xl font-bold text-amber-700">{analysis.overview.missingValues}</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border border-blue-200 text-center">
              <p className="text-sm text-blue-600">Date Range</p>
              <p className="text-sm font-bold text-blue-800 mt-2">{analysis.overview.dateRange}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-bold text-sm text-gov-charcoal mb-4">Top Categories</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analysis.chartData.categoryChart} layout="vertical" margin={{ left: 20 }}>
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12 }} />
                    <RechartsTooltip />
                    <Bar dataKey="count" fill="#1e3a5f" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-bold text-sm text-gov-charcoal mb-4">Status & Priority Distribution</h3>
              <div className="flex h-64">
                <div className="w-1/2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={analysis.chartData.statusChart} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={70}>
                        {analysis.chartData.statusChart.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name] || COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <p className="text-center text-xs font-medium text-gray-500">Status</p>
                </div>
                <div className="w-1/2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={analysis.chartData.priorityChart} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={70}>
                        {analysis.chartData.priorityChart.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={PRIORITY_COLORS[entry.name] || COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <RechartsTooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <p className="text-center text-xs font-medium text-gray-500">Priority</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white p-5 rounded-lg shadow-sm border border-gray-200">
              <h3 className="font-bold text-sm text-gov-charcoal mb-4">Monthly Trend</h3>
              {analysis.chartData.monthlyTrend ? (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={analysis.chartData.monthlyTrend}>
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis />
                      <RechartsTooltip />
                      <Legend />
                      <Line type="monotone" dataKey="cases" name="Cases Filed" stroke="#1e3a5f" strokeWidth={2} />
                      <Line type="monotone" dataKey="resolved" name="Cases Resolved" stroke="#2e7d32" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-400 text-sm">Trend data not available</div>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-white p-5 rounded-lg shadow-sm border border-red-200">
                <h3 className="font-bold text-sm text-red-800 mb-4 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" /> Pending Cases Summary
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">Total Pending</p>
                    <p className="text-2xl font-bold text-red-600">{analysis.pendingCases.total}</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-red-50 p-3 rounded w-1/2">
                      <p className="text-[10px] text-red-600 uppercase font-bold">Longest</p>
                      <p className="text-lg font-bold text-red-700">{analysis.pendingCases.longestPendingDays} days</p>
                    </div>
                    <div className="bg-red-50 p-3 rounded w-1/2">
                      <p className="text-[10px] text-red-600 uppercase font-bold">High Priority</p>
                      <p className="text-lg font-bold text-red-700">{analysis.pendingCases.highPriorityPending}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200">
                <h3 className="font-bold text-sm text-gov-charcoal mb-3">Identified Trends</h3>
                <ul className="space-y-3 text-sm text-gray-700">
                  {analysis.trends.map((trend, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-gov-navy font-bold">{idx + 1}.</span>
                      <span>{trend}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-[10px] text-gray-400 mt-4 text-right italic">Observed from dataset</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 bg-gov-navy text-white flex justify-between items-center">
              <h3 className="font-bold flex items-center gap-2">
                <FileText className="w-5 h-5" /> Executive Management Briefing
              </h3>
              <div className="flex gap-2">
                <CopyButton text={getBriefingText()} label="Copy Briefing" />
                <DownloadButton content={getBriefingText()} filename="management-briefing" />
              </div>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-lg font-bold text-blue-800 mb-3 border-b border-blue-100 pb-2">Key Findings</h4>
                <ul className="space-y-2">
                  {analysis.managementBriefing.keyFindings.map((item, idx) => (
                    <li key={idx} className="flex gap-2 text-gray-700">
                      <span className="text-blue-500 mt-1">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-bold text-amber-600 mb-3 border-b border-amber-100 pb-2">Areas Requiring Attention</h4>
                <ul className="space-y-2">
                  {analysis.managementBriefing.areasRequiringAttention.map((item, idx) => (
                    <li key={idx} className="flex gap-2 text-gray-700">
                      <span className="text-amber-500 mt-1">•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-bold text-green-700 mb-3 border-b border-green-100 pb-2">Suggested Follow-up</h4>
                <ul className="space-y-2">
                  {analysis.managementBriefing.suggestedFollowUp.map((item, idx) => (
                    <li key={idx} className="flex gap-2 text-gray-700">
                      <span className="text-green-600 mt-1">→</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <WhatAIDid steps={[
            'Scanned the dataset structure and identified column types',
            'Counted records by category, status and priority',
            'Calculated pending case durations',
            'Identified top categories by volume',
            'Generated monthly trend data from date fields',
            'Produced a management briefing based on the observed data patterns'
          ]} />
          
          <PromptPanel prompt={`You are an AI data analyst for government operations. Analyze the provided dataset and custom prompt: "${customPrompt}".
Output a JSON response containing:
- Data overview (counts, missing values)
- Top categories and charts data
- Pending cases analysis
- Key trends identified from the raw data
- A structured management briefing with findings, attention areas, and actionable follow-ups.`} />
          
          <ResponsibleAIAlert />
          <AuditFooter />
          
          <div className="flex justify-center mt-8">
            <button onClick={resetAll} className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gov-charcoal font-medium rounded transition-colors">
              Analyze Another Dataset
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
