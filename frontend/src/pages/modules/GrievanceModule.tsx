import React, { useState } from 'react';
import { 
  BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip as RechartsTooltip, Legend
} from 'recharts';
import { Trash2, Plus, AlertCircle, FileText, CheckCircle, Clock, Upload } from 'lucide-react';
import { toast } from 'react-hot-toast';

import { ModuleHeader } from '../../components/common/ModuleHeader';
import { PrivacyNotice } from '../../components/common/PrivacyNotice';
import { AIProcessingIndicator } from '../../components/common/AIProcessingIndicator';
import { CopyButton } from '../../components/common/CopyButton';
import { DownloadButton } from '../../components/common/DownloadButton';
import { WhatAIDid } from '../../components/common/WhatAIDid';
import { PromptPanel } from '../../components/common/PromptPanel';
import { ResponsibleAIAlert } from '../../components/common/ResponsibleAIAlert';
import { AuditFooter } from '../../components/common/AuditFooter';
import { grievanceAPI } from '../../services/api';
import { Complaint, ProcessedComplaint } from '../../types';

const SAMPLE_GRIEVANCES: Complaint[] = [
  {
    id: 'GR-2024-001',
    text: 'The road in Ward No. 12, near the main market area, has developed large potholes causing accidents and difficulty for residents and vehicles. Multiple representations have been made to the ward office but no repair work has begun.',
    category: '',
    dateReceived: '2024-10-10',
    status: 'Open',
    location: 'Ward No. 12, Berhampur',
    additionalInfo: 'Two minor accidents reported near the pothole stretch.'
  },
  {
    id: 'GR-2024-002',
    text: 'I am a retired government employee. My pension payment has not been credited for the past 3 months. I depend on this for my medical and daily expenses. I have visited the Treasury Office twice but the matter is unresolved.',
    category: '',
    dateReceived: '2024-10-12',
    status: 'Pending',
    location: 'Berhampur Municipality',
    additionalInfo: 'Pensioner is 72 years old with ongoing medical treatment.'
  },
  {
    id: 'GR-2024-003',
    text: 'I applied for mutation of land record following purchase of agricultural land. It has been 8 months since the application was submitted at the Revenue Inspector office but the mutation has not been completed.',
    category: '',
    dateReceived: '2024-10-08',
    status: 'Open',
    location: 'Chhatrapur Block',
    additionalInfo: ''
  }
];

const CATEGORIES = [
  'Revenue/Land', 'Municipal Services', 'Roads', 'Water Supply', 'Electricity', 
  'Pension', 'Certificate/Documentation', 'Public Distribution', 'Welfare Scheme', 
  'Education', 'Health Services', 'Other'
];

const STATUSES = ['Open', 'Pending', 'Under Review', 'Resolved'];

const PRIORITY_COLORS: Record<string, string> = { High: '#ef4444', Medium: '#d4a017', Low: '#2e7d32' };

export function GrievanceModule() {
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false);
  const [complaints, setComplaints] = useState<Complaint[]>([
    { id: 'GR-2024-001', text: '', category: '', dateReceived: '', status: 'Open', location: '', additionalInfo: '' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<ProcessedComplaint[] | null>(null);
  const [selectedResultIndex, setSelectedResultIndex] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [activeResultTab, setActiveResultTab] = useState<'overview' | 'response' | 'actions'>('overview');
  const [isExtracting, setIsExtracting] = useState(false);
  const [inputMethod, setInputMethod] = useState<'upload' | 'paste'>('upload');
  const [pastedText, setPastedText] = useState('');

  const handleAddComplaint = () => {
    if (complaints.length >= 5) return;
    const newId = `GR-${new Date().getFullYear()}-${String(complaints.length + 1).padStart(3, '0')}`;
    setComplaints([...complaints, { id: newId, text: '', category: '', dateReceived: '', status: 'Open', location: '', additionalInfo: '' }]);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsExtracting(true);
    setError(null);
    try {
      const response = await grievanceAPI.extract(file);
      if (Array.isArray(response.data) && response.data.length > 0) {
        setComplaints(response.data);
        toast.success(`Successfully extracted ${response.data.length} complaints`);
      } else {
        toast.error('Could not identify any complaints in the document');
      }
    } catch (err: any) {
      const serverMessage = err.response?.data?.message || err.response?.data?.error;
      const errorMsg = typeof serverMessage === 'object'
        ? (serverMessage.message || JSON.stringify(serverMessage))
        : (serverMessage || 'Failed to extract complaints from document');
      setError(errorMsg);
      toast.error('Extraction failed');
    } finally {
      setIsExtracting(false);
    }
  };

  const handleExtractText = async () => {
    if (!pastedText.trim()) {
      toast.error('Please paste some text to extract');
      return;
    }
    setIsExtracting(true);
    setError(null);
    try {
      const response = await grievanceAPI.extractText(pastedText);
      if (Array.isArray(response.data) && response.data.length > 0) {
        setComplaints(response.data);
        toast.success(`Successfully extracted ${response.data.length} complaints from pasted text`);
      } else {
        toast.error('Could not identify any complaints in the pasted text');
      }
    } catch (err: any) {
      const serverMessage = err.response?.data?.message || err.response?.data?.error;
      const errorMsg = typeof serverMessage === 'object'
        ? (serverMessage.message || JSON.stringify(serverMessage))
        : (serverMessage || 'Failed to extract complaints from pasted text');
      setError(errorMsg);
      toast.error('Extraction failed');
    } finally {
      setIsExtracting(false);
    }
  };

  const handleRemoveComplaint = (index: number) => {
    const updated = complaints.filter((_, i) => i !== index);
    setComplaints(updated);
  };

  const handleComplaintChange = (index: number, field: keyof Complaint, value: string) => {
    const updated = [...complaints];
    updated[index] = { ...updated[index], [field]: value };
    setComplaints(updated);
  };

  const loadSampleData = () => setComplaints([...SAMPLE_GRIEVANCES]);

  const clearAll = () => setComplaints([{ id: `GR-${new Date().getFullYear()}-001`, text: '', category: '', dateReceived: '', status: 'Open', location: '', additionalInfo: '' }]);

  const processGrievances = async () => {
    const emptyCount = complaints.filter(c => !c.text.trim()).length;
    if (emptyCount > 0) {
      toast.error('Please fill in the complaint text for all entries.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    try {
      const response = await grievanceAPI.process(complaints);
      setResults(response.data);
      setSelectedResultIndex(0);
      toast.success('Grievances processed successfully');
    } catch (err: any) {
      setError(err.message || 'Failed to process grievances');
      toast.error('Error processing grievances');
    } finally {
      setIsLoading(false);
    }
  };

  const resetBatch = () => {
    setResults(null);
    setError(null);
    setComplaints([{ id: `GR-${new Date().getFullYear()}-001`, text: '', category: '', dateReceived: '', status: 'Open', location: '', additionalInfo: '' }]);
  };

  const getStats = () => {
    if (!results) return { total: 0, high: 0, medium: 0, low: 0 };
    return {
      total: results.length,
      high: results.filter(r => r.priority === 'High').length,
      medium: results.filter(r => r.priority === 'Medium').length,
      low: results.filter(r => r.priority === 'Low').length,
    };
  };

  const stats = getStats();

  const categoryData = results ? Object.entries(
    results.reduce((acc, curr) => {
      acc[curr.aiCategory] = (acc[curr.aiCategory] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([name, count]) => ({ name, count })) : [];

  const priorityData = [
    { name: 'High', value: stats.high },
    { name: 'Medium', value: stats.medium },
    { name: 'Low', value: stats.low },
  ].filter(d => d.value > 0);

  const selectedResult = results ? results[selectedResultIndex] : null;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <ModuleHeader 
        number="Module 3" 
        title="Citizen Grievance Assistant" 
        description="Categorize, prioritize, and respond to citizen complaints using AI." 
        trainingMode={true} 
      />

      <PrivacyNotice 
        message="Do not enter personally identifiable, confidential, sensitive or restricted citizen information into a public AI service. Use anonymized or fictional training data for demonstrations." 
        requireAcknowledge={true}
        onAcknowledge={() => setPrivacyAcknowledged(true)}
      />

      {!privacyAcknowledged ? (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center text-gray-500">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p>Please acknowledge the privacy notice above to proceed.</p>
        </div>
      ) : (
        <>
          <div className="bg-white p-4 rounded-lg border border-gov-border shadow-sm mb-6">
            <h3 className="font-bold text-gov-charcoal mb-2">Training Mode</h3>
            <ul className="text-sm text-gov-muted space-y-1">
              <li><strong>Scenario:</strong> Your office has received multiple citizen complaints today.</li>
              <li><strong>Objective:</strong> Quickly categorize, prioritize and prepare responses for multiple complaints.</li>
              <li><strong>Step 1:</strong> Enter complaint details (or use sample data)</li>
              <li><strong>Step 2:</strong> AI categorizes each complaint and assigns priority</li>
              <li><strong>Step 3:</strong> Review the AI classification — it may need correction</li>
              <li><strong>Step 4:</strong> Edit draft responses before sending. AI output is a starting point, not a final product.</li>
            </ul>
          </div>

          {!results && !isLoading && (
            <div className="space-y-6">
              {/* Input Method Selector */}
              <div className="flex border-b border-gray-200">
                <button 
                  type="button"
                  onClick={() => setInputMethod('upload')} 
                  className={`px-4 py-2 font-medium text-sm transition-colors ${inputMethod === 'upload' ? 'text-gov-navy border-b-2 border-gov-navy' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  Upload File
                </button>
                <button 
                  type="button"
                  onClick={() => setInputMethod('paste')} 
                  className={`px-4 py-2 font-medium text-sm transition-colors ${inputMethod === 'paste' ? 'text-gov-navy border-b-2 border-gov-navy' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  Paste Text
                </button>
              </div>

              {inputMethod === 'upload' ? (
                <div className="border-2 border-dashed border-gray-300 hover:border-gov-navy bg-gray-50 rounded-lg p-4 text-center transition-colors relative">
                  <input
                    type="file"
                    accept=".pdf,.docx,.txt"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    disabled={isExtracting}
                  />
                  <div className="flex flex-col items-center justify-center space-y-1">
                    <Upload className="w-8 h-8 text-gray-400" />
                    <p className="text-sm font-semibold text-gray-700">Upload Grievance Document to Extract Complaints</p>
                    <p className="text-xs text-gray-500">Supports PDF, DOCX, or TXT formats containing one or more complaints</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <textarea
                    rows={4}
                    placeholder="Paste complaint letter or text containing citizen grievances here..."
                    value={pastedText}
                    onChange={(e) => setPastedText(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-gov-navy text-sm font-sans"
                    disabled={isExtracting}
                  />
                  <button
                    type="button"
                    onClick={handleExtractText}
                    disabled={!pastedText.trim() || isExtracting}
                    className="px-4 py-2 bg-gov-navy hover:bg-gov-navy-light text-white text-xs font-semibold rounded disabled:opacity-50 transition-colors"
                  >
                    Extract Complaints
                  </button>
                </div>
              )}

              {isExtracting && (
                <div className="bg-blue-50 border border-blue-200 text-blue-800 rounded p-3 text-sm flex items-center gap-2 justify-center animate-pulse">
                  <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-800"></span>
                  Extracting and parsing citizen complaints from uploaded document...
                </div>
              )}

              <div className="flex flex-wrap gap-2 justify-end">
                <button onClick={loadSampleData} className="px-4 py-2 text-sm font-medium bg-amber-100 text-amber-800 rounded hover:bg-amber-200" disabled={isExtracting}>Use Sample Data</button>
                <button onClick={clearAll} className="px-4 py-2 text-sm font-medium bg-gray-100 text-gray-700 rounded hover:bg-gray-200" disabled={isExtracting}>Clear All</button>
              </div>

              <div className="space-y-4">
                {complaints.map((complaint, index) => (
                  <div key={index} className="bg-white p-6 rounded-lg border border-gov-border shadow-sm">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-lg text-gov-navy">Complaint {index + 1}</h3>
                      {complaints.length > 1 && (
                        <button onClick={() => handleRemoveComplaint(index)} className="text-red-500 hover:text-red-700">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor={`id-${index}`} className="block text-sm font-medium text-gray-700">Complaint ID</label>
                        <input id={`id-${index}`} type="text" value={complaint.id} onChange={(e) => handleComplaintChange(index, 'id', e.target.value)} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-gov-navy" />
                      </div>
                      
                      <div className="space-y-2">
                        <label htmlFor={`date-${index}`} className="block text-sm font-medium text-gray-700">Date Received</label>
                        <input id={`date-${index}`} type="date" value={complaint.dateReceived} onChange={(e) => handleComplaintChange(index, 'dateReceived', e.target.value)} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-gov-navy" />
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <label htmlFor={`text-${index}`} className="block text-sm font-medium text-gray-700">Complaint Text *</label>
                        <textarea id={`text-${index}`} rows={4} value={complaint.text} onChange={(e) => handleComplaintChange(index, 'text', e.target.value)} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-gov-navy" required />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor={`category-${index}`} className="block text-sm font-medium text-gray-700">Category</label>
                        <select id={`category-${index}`} value={complaint.category} onChange={(e) => handleComplaintChange(index, 'category', e.target.value)} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-gov-navy">
                          <option value="">Select Category</option>
                          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor={`status-${index}`} className="block text-sm font-medium text-gray-700">Current Status</label>
                        <select id={`status-${index}`} value={complaint.status} onChange={(e) => handleComplaintChange(index, 'status', e.target.value)} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-gov-navy">
                          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label htmlFor={`location-${index}`} className="block text-sm font-medium text-gray-700">Location (General area/ward only)</label>
                        <input id={`location-${index}`} type="text" value={complaint.location} onChange={(e) => handleComplaintChange(index, 'location', e.target.value)} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-gov-navy" />
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <label htmlFor={`info-${index}`} className="block text-sm font-medium text-gray-700">Additional Info</label>
                        <textarea id={`info-${index}`} rows={2} value={complaint.additionalInfo} onChange={(e) => handleComplaintChange(index, 'additionalInfo', e.target.value)} className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-gov-navy" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {complaints.length < 5 && (
                <button onClick={handleAddComplaint} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gov-navy bg-gov-bg border border-gov-border rounded hover:bg-gray-100">
                  <Plus className="w-4 h-4" /> Add Another Complaint
                </button>
              )}

              <div className="bg-white p-6 rounded-lg border border-gov-border shadow-sm flex flex-col items-center gap-4">
                <p className="text-gov-charcoal font-medium">{complaints.length} complaint(s) ready for processing</p>
                <button onClick={processGrievances} className="px-8 py-3 bg-gov-navy text-white font-bold rounded-lg hover:bg-gov-navy-light text-lg transition-colors">
                  Process Grievances
                </button>
              </div>
            </div>
          )}

          {isLoading && (
            <AIProcessingIndicator show={isLoading} message="Categorizing the complaints..." />
          )}

          {error && (
            <div className="bg-red-50 text-red-700 p-4 rounded-lg border border-red-200">
              {error}
            </div>
          )}

          {results && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 text-center">
                  <p className="text-sm text-gray-500">Total Complaints</p>
                  <p className="text-3xl font-bold text-gov-charcoal">{stats.total}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-red-200 text-center">
                  <p className="text-sm text-red-500 font-medium">High Priority</p>
                  <p className="text-3xl font-bold text-red-600">{stats.high}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-amber-200 text-center">
                  <p className="text-sm text-amber-500 font-medium">Medium Priority</p>
                  <p className="text-3xl font-bold text-amber-600">{stats.medium}</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-green-200 text-center">
                  <p className="text-sm text-green-500 font-medium">Low Priority</p>
                  <p className="text-3xl font-bold text-green-600">{stats.low}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <h3 className="font-bold text-sm text-gov-charcoal mb-4 text-center">Category Distribution</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={categoryData}>
                        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                        <YAxis />
                        <RechartsTooltip />
                        <Bar dataKey="count" fill="#1e3a5f" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <h3 className="font-bold text-sm text-gov-charcoal mb-4 text-center">Priority Distribution</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={priorityData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                          {priorityData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={PRIORITY_COLORS[entry.name]} />
                          ))}
                        </Pie>
                        <RechartsTooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                  <div className="p-4 bg-gray-50 border-b border-gray-200 font-bold text-gov-charcoal">
                    Processed Complaints
                  </div>
                  <div className="max-h-[600px] overflow-y-auto">
                    {results.map((result, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setSelectedResultIndex(idx)}
                        className={`w-full text-left p-4 border-b border-gray-100 hover:bg-blue-50 transition-colors ${selectedResultIndex === idx ? 'bg-blue-50 border-l-4 border-l-gov-navy' : ''}`}
                      >
                        <div className="font-medium text-sm text-gov-navy mb-1">{result.id}</div>
                        <div className="flex gap-2 mb-2">
                          <span className={`text-[10px] px-2 py-0.5 rounded font-bold text-white`} style={{ backgroundColor: PRIORITY_COLORS[result.priority] }}>
                            {result.priority}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-gray-200 text-gray-700 truncate max-w-[120px]">
                            {result.aiCategory}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 line-clamp-2">{result.text}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="md:w-2/3 bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col">
                  {selectedResult && (
                    <>
                      <div className="flex border-b border-gray-200">
                        {['overview', 'response', 'actions'].map(tab => (
                          <button 
                            key={tab}
                            onClick={() => setActiveResultTab(tab as any)}
                            className={`flex-1 py-3 text-sm font-medium text-center capitalize transition-colors ${activeResultTab === tab ? 'text-gov-navy border-b-2 border-gov-navy bg-blue-50/50' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}
                          >
                            {tab}
                          </button>
                        ))}
                      </div>

                      <div className="p-6 flex-1 overflow-y-auto">
                        {activeResultTab === 'overview' && (
                          <div className="space-y-6">
                            <div className="flex flex-wrap gap-4 items-start">
                              <div>
                                <h4 className="text-xs font-bold text-gray-500 uppercase">AI Category</h4>
                                <p className="font-medium text-gov-navy text-lg">{selectedResult.aiCategory}</p>
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-gray-500 uppercase">Assigned Priority</h4>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className={`px-2 py-1 rounded text-xs font-bold text-white`} style={{ backgroundColor: PRIORITY_COLORS[selectedResult.priority] }}>
                                    {selectedResult.priority}
                                  </span>
                                  <span className="text-sm text-gray-600">{selectedResult.priorityReason}</span>
                                </div>
                              </div>
                            </div>

                            <div>
                              <h4 className="text-sm font-bold text-gov-charcoal mb-3">Extracted Facts</h4>
                              <div className="border border-gray-200 rounded-lg overflow-hidden">
                                <table className="min-w-full divide-y divide-gray-200 text-sm">
                                  <tbody className="divide-y divide-gray-200 bg-white">
                                    {Object.entries(selectedResult.factExtraction).map(([key, value]) => (
                                      <tr key={key}>
                                        <td className="py-2 px-4 bg-gray-50 font-medium text-gray-700 capitalize w-1/3 whitespace-nowrap">
                                          {key.replace(/([A-Z])/g, ' $1').trim()}
                                        </td>
                                        <td className="py-2 px-4 text-gray-600">{value as string}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                            
                            <div>
                              <h4 className="text-sm font-bold text-gov-charcoal mb-2">Original Complaint</h4>
                              <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded border border-gray-100">{selectedResult.text}</p>
                            </div>
                          </div>
                        )}

                        {activeResultTab === 'response' && (
                          <div className="space-y-4">
                            <div className="flex justify-between items-center">
                              <p className="text-sm font-medium text-gov-charcoal">AI-generated draft response — review before sending</p>
                              <div className="flex gap-2">
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded cursor-pointer">Formal</span>
                                <span className="px-2 py-1 bg-gray-100 text-gray-600 hover:bg-gray-200 text-xs rounded cursor-pointer">Polite</span>
                                <span className="px-2 py-1 bg-gray-100 text-gray-600 hover:bg-gray-200 text-xs rounded cursor-pointer">Simple</span>
                                <span className="px-2 py-1 bg-gray-100 text-gray-600 hover:bg-gray-200 text-xs rounded cursor-pointer">Citizen-Friendly</span>
                              </div>
                            </div>
                            
                            <textarea 
                              className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gov-navy text-sm font-serif leading-relaxed"
                              defaultValue={selectedResult.draftResponse}
                            />
                            
                            <div className="flex justify-end gap-3">
                              <CopyButton text={selectedResult.draftResponse} />
                              <DownloadButton content={selectedResult.draftResponse} filename={`${selectedResult.id}-response`} />
                            </div>
                          </div>
                        )}

                        {activeResultTab === 'actions' && (
                          <div className="space-y-4">
                            <h4 className="text-sm font-bold text-gov-charcoal">Action Checklist</h4>
                            <div className="border border-gray-200 rounded-lg overflow-hidden overflow-x-auto">
                              <table className="min-w-full divide-y divide-gray-200 text-sm">
                                <thead className="bg-gray-50">
                                  <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Responsible Unit</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Timeline</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                  </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                  {selectedResult.actionChecklist.map((action, idx) => (
                                    <tr key={idx}>
                                      <td className="px-4 py-3 text-gray-900">{action.action}</td>
                                      <td className="px-4 py-3 text-gray-500">{action.responsibleUnit}</td>
                                      <td className="px-4 py-3">
                                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                          action.priority === 'High' ? 'bg-red-100 text-red-800' : 
                                          action.priority === 'Medium' ? 'bg-amber-100 text-amber-800' : 
                                          'bg-green-100 text-green-800'
                                        }`}>
                                          {action.priority}
                                        </span>
                                      </td>
                                      <td className="px-4 py-3 text-gray-500">{action.suggestedTimeline}</td>
                                      <td className="px-4 py-3">
                                        <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                                          {action.status}
                                        </span>
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <WhatAIDid steps={[
                'Analyzed complaint text to identify the subject matter',
                'Matched complaint to a government service category',
                'Assessed urgency based on nature of issue and population affected',
                'Extracted key facts from unstructured complaint text',
                'Generated a formal, citizen-friendly draft response',
                'Created a structured action checklist with suggested timelines'
              ]} />
              
              <PromptPanel prompt={`You are a government grievance officer AI. Process the following citizen complaints and output JSON for each:
- Category mapping
- Priority (High/Medium/Low) + reasoning
- Fact extraction (issue, date, location, etc.)
- Professional response draft
- Actionable steps with responsible unit and timeline.`} />
              
              <ResponsibleAIAlert />
              <AuditFooter />
              
              <div className="flex justify-center mt-8">
                <button onClick={resetBatch} className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gov-charcoal font-medium rounded transition-colors">
                  Process Another Batch
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
