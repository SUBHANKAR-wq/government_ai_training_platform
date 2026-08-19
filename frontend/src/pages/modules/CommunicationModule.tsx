import React, { useState } from 'react';
import { 
  FileText, Bell, List, CheckSquare, Send, Package, 
  ChevronDown, ChevronUp, AlertCircle, Upload
} from 'lucide-react';
import { ModuleHeader } from '../../components/common/ModuleHeader';
import { AIProcessingIndicator } from '../../components/common/AIProcessingIndicator';
import { WhatAIDid } from '../../components/common/WhatAIDid';
import { PromptPanel } from '../../components/common/PromptPanel';
import { ResponsibleAIAlert } from '../../components/common/ResponsibleAIAlert';
import { AuditFooter } from '../../components/common/AuditFooter';
import { CopyButton } from '../../components/common/CopyButton';
import { DownloadButton } from '../../components/common/DownloadButton';
import { communicationAPI } from '../../services/api';
import { CommunicationFormData, CommunicationOutput, ActionPoint, CommunicationTask } from '../../types';
import toast from 'react-hot-toast';

const SAMPLE_DATA: CommunicationFormData = {
  departmentName: 'Office of the Sub-Collector, Berhampur',
  meetingTitle: 'District-Level Review Meeting on Pending Public Grievances',
  meetingDate: '2024-10-25',
  meetingTime: '10:00 AM',
  venue: 'Conference Hall, Collectorate, Berhampur',
  chairperson: 'Sub-Collector, Berhampur',
  participants: 'Revenue Officers, Block Development Officers, District Programme Officers, Sub-Registrars, Section Officers of relevant departments',
  meetingPurpose: 'To review the status of pending public grievances, identify systemic issues and decide on corrective actions.',
  keyTopics: 'Status of pending revenue mutations, Road repair grievances in urban wards, Pension disbursement delays, Certificate issuance backlog, Status of welfare scheme beneficiaries',
  instructions: 'All officers must bring department-wise pending grievance data. Data must be updated as of the previous working day.',
  additionalInfo: 'A formal action-taken report must be submitted to the Collector office within 5 working days of this meeting.'
};

const EMPTY_FORM: CommunicationFormData = {
  departmentName: '',
  meetingTitle: '',
  meetingDate: '',
  meetingTime: '',
  venue: '',
  chairperson: '',
  participants: '',
  meetingPurpose: '',
  keyTopics: '',
  instructions: '',
  additionalInfo: ''
};

const TASKS: {id: string, label: string, icon: React.ComponentType<{className?: string}>, highlight?: boolean}[] = [
  { id: 'letter', label: 'Generate Official Letter', icon: FileText },
  { id: 'notice', label: 'Generate Notice', icon: Bell },
  { id: 'agenda', label: 'Generate Meeting Agenda', icon: List },
  { id: 'actionPoints', label: 'Generate Action Points', icon: CheckSquare },
  { id: 'followUp', label: 'Generate Follow-up Communication', icon: Send },
  { id: 'complete', label: 'Generate Complete Package', icon: Package, highlight: true }
];

export function CommunicationModule() {
  const [formData, setFormData] = useState<CommunicationFormData>(EMPTY_FORM);
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState<CommunicationOutput | null>(null);
  const [activeOutputTab, setActiveOutputTab] = useState<'letter' | 'notice' | 'agenda' | 'actionPoints' | 'followUp' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [trainingMode, setTrainingMode] = useState(true);
  const [formCollapsed, setFormCollapsed] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [inputMethod, setInputMethod] = useState<'upload' | 'paste'>('upload');
  const [pastedText, setPastedText] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(null);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsExtracting(true);
    setError(null);
    try {
      const response = await communicationAPI.extract(file);
      setFormData(response.data);
      toast.success('Successfully extracted details from document');
    } catch (err: any) {
      const serverMessage = err.response?.data?.message || err.response?.data?.error;
      const errorMsg = typeof serverMessage === 'object'
        ? (serverMessage.message || JSON.stringify(serverMessage))
        : (serverMessage || 'Failed to extract meeting details from document');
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
      const response = await communicationAPI.extractText(pastedText);
      setFormData(response.data);
      toast.success('Successfully extracted details from pasted text');
    } catch (err: any) {
      const serverMessage = err.response?.data?.message || err.response?.data?.error;
      const errorMsg = typeof serverMessage === 'object'
        ? (serverMessage.message || JSON.stringify(serverMessage))
        : (serverMessage || 'Failed to extract meeting details from pasted text');
      setError(errorMsg);
      toast.error('Extraction failed');
    } finally {
      setIsExtracting(false);
    }
  };

  const loadSample = () => {
    setFormData(SAMPLE_DATA);
    setError(null);
  };

  const clearForm = () => {
    setFormData(EMPTY_FORM);
    setError(null);
  };

  const toggleTask = (taskId: string) => {
    if (taskId === 'complete') {
      if (selectedTasks.includes('complete')) {
        setSelectedTasks([]);
      } else {
        setSelectedTasks(['letter', 'notice', 'agenda', 'actionPoints', 'followUp', 'complete']);
      }
    } else {
      let newTasks = selectedTasks.includes(taskId)
        ? selectedTasks.filter(t => t !== taskId && t !== 'complete')
        : [...selectedTasks, taskId];
      
      const allIndividualSelected = TASKS.filter(t => t.id !== 'complete').every(t => newTasks.includes(t.id));
      if (allIndividualSelected && !newTasks.includes('complete')) {
        newTasks.push('complete');
      }
      setSelectedTasks(newTasks);
    }
  };

  const validateForm = () => {
    const required = ['departmentName', 'meetingTitle', 'meetingDate', 'meetingTime', 'venue', 'chairperson', 'meetingPurpose'];
    for (const field of required) {
      if (!formData[field as keyof CommunicationFormData]) {
        setError(`Please fill in the required field: ${field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}`);
        return false;
      }
    }
    return true;
  };

  const generateOutput = async () => {
    if (!validateForm()) return;
    if (selectedTasks.length === 0) {
      setError('Please select at least one task to generate.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setStep(3);
    setFormCollapsed(true);
    
    try {
      const apiTasks = selectedTasks.includes('complete') 
        ? ['letter', 'notice', 'agenda', 'actionPoints', 'followUp'] 
        : selectedTasks.filter(t => t !== 'complete');

      const response = await communicationAPI.generate({
        ...formData,
        tasks: apiTasks
      });
      
      setOutput(response.data);
      
      // Set first available output as active tab
      const availableTabs = Object.keys(response.data).filter(k => response.data[k as keyof CommunicationOutput]) as any[];
      if (availableTabs.length > 0) {
        setActiveOutputTab(availableTabs[0]);
      }
      toast.success('Generation complete');
    } catch (err: any) {
      setError(err.message || 'Failed to generate content. Please try again.');
      setStep(2);
      setFormCollapsed(false);
      toast.error('Generation failed');
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setOutput(null);
    setStep(1);
    setFormCollapsed(false);
  };

  const renderOutputTabContent = () => {
    if (!output || !activeOutputTab) return null;
    
    if (activeOutputTab === 'actionPoints' && output.actionPoints) {
      return (
        <div className="bg-white p-6 rounded-md shadow-sm border border-gray-200">
          <div className="flex justify-end gap-2 mb-4">
            <CopyButton text={JSON.stringify(output.actionPoints, null, 2)} />
            <DownloadButton content={JSON.stringify(output.actionPoints, null, 2)} filename="action-points" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse border border-gray-300">
              <thead className="bg-gray-50 text-gray-700">
                <tr>
                  <th className="border border-gray-300 px-4 py-2">Sl. No.</th>
                  <th className="border border-gray-300 px-4 py-2">Action Item</th>
                  <th className="border border-gray-300 px-4 py-2">Responsible Officer</th>
                  <th className="border border-gray-300 px-4 py-2">Deadline</th>
                  <th className="border border-gray-300 px-4 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {output.actionPoints.map((ap: ActionPoint, i: number) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-2 text-center">{ap.slNo}</td>
                    <td className="border border-gray-300 px-4 py-2">{ap.actionItem}</td>
                    <td className="border border-gray-300 px-4 py-2">{ap.responsibleOfficer}</td>
                    <td className="border border-gray-300 px-4 py-2">{ap.deadline}</td>
                    <td className="border border-gray-300 px-4 py-2">{ap.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    const content = output[activeOutputTab as keyof CommunicationOutput] as string;
    if (!content) return null;

    return (
      <div className="bg-white p-8 rounded-md shadow-sm border border-gray-200">
        <div className="flex justify-end gap-2 mb-4 border-b pb-4">
          <CopyButton text={content} />
          <DownloadButton content={content} filename={activeOutputTab} />
        </div>
        <div className="prose max-w-none text-black whitespace-pre-wrap font-serif text-sm leading-relaxed">
          {content}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <ModuleHeader 
        number="M1"
        title="Official Communication Generator"
        description="Transform raw meeting details into formal government documents instantly."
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
            <li><strong>Scenario:</strong> A district office needs to organize a meeting and issue all related communications.</li>
            <li><strong>Objective:</strong> Demonstrate how AI can generate a complete communication package from basic meeting information.</li>
            <li><strong>Step 1:</strong> Fill in the meeting details (or click "Try Sample")</li>
            <li><strong>Step 2:</strong> Select which documents to generate</li>
            <li><strong>Step 3:</strong> Review the AI output carefully before use</li>
            <li><strong>Step 4:</strong> Verify all names, dates, and designations before sending</li>
          </ul>
        </div>
      )}

      {error && (
        <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Step 1: Form */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6 overflow-hidden">
        <div 
          className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center cursor-pointer"
          onClick={() => setFormCollapsed(!formCollapsed)}
        >
          <h2 className="text-lg font-bold text-gov-charcoal">Step 1: Meeting Details</h2>
          <button className="text-gray-500 hover:text-gray-700">
            {formCollapsed ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
          </button>
        </div>
        
        {!formCollapsed && (
          <div className="p-6 space-y-6">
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
                  <p className="text-sm font-semibold text-gray-700">Upload Document to Auto-Fill details</p>
                  <p className="text-xs text-gray-500">Supports PDF, DOCX, or TXT formats</p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <textarea
                  rows={4}
                  placeholder="Paste your meeting notes, report, or details here..."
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
                  Extract Details
                </button>
              </div>
            )}

            {isExtracting && (
              <div className="bg-blue-50 border border-blue-200 text-blue-800 rounded p-3 text-sm flex items-center gap-2 justify-center animate-pulse">
                <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-800"></span>
                Extracting and parsing meeting parameters from uploaded document...
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Department / Office Name *</label>
                  <input type="text" name="departmentName" value={formData.departmentName} onChange={handleInputChange} className="gov-input w-full p-2 border rounded focus:ring-2 focus:ring-gov-navy" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Title *</label>
                  <input type="text" name="meetingTitle" value={formData.meetingTitle} onChange={handleInputChange} className="gov-input w-full p-2 border rounded focus:ring-2 focus:ring-gov-navy" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                    <input type="date" name="meetingDate" value={formData.meetingDate} onChange={handleInputChange} className="gov-input w-full p-2 border rounded focus:ring-2 focus:ring-gov-navy" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Time *</label>
                    <input type="time" name="meetingTime" value={formData.meetingTime} onChange={handleInputChange} className="gov-input w-full p-2 border rounded focus:ring-2 focus:ring-gov-navy" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Venue *</label>
                  <input type="text" name="venue" value={formData.venue} onChange={handleInputChange} className="gov-input w-full p-2 border rounded focus:ring-2 focus:ring-gov-navy" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Chairperson *</label>
                  <input type="text" name="chairperson" value={formData.chairperson} onChange={handleInputChange} className="gov-input w-full p-2 border rounded focus:ring-2 focus:ring-gov-navy" />
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Participants <span className="text-gray-400 font-normal">(separate by comma)</span></label>
                  <textarea name="participants" value={formData.participants} onChange={handleInputChange} rows={2} className="gov-input w-full p-2 border rounded focus:ring-2 focus:ring-gov-navy"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Purpose *</label>
                  <textarea name="meetingPurpose" value={formData.meetingPurpose} onChange={handleInputChange} rows={2} className="gov-input w-full p-2 border rounded focus:ring-2 focus:ring-gov-navy"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Key Topics <span className="text-gray-400 font-normal">(separate by comma)</span></label>
                  <textarea name="keyTopics" value={formData.keyTopics} onChange={handleInputChange} rows={2} className="gov-input w-full p-2 border rounded focus:ring-2 focus:ring-gov-navy"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Instructions <span className="text-gray-400 font-normal">(Optional)</span></label>
                  <textarea name="instructions" value={formData.instructions} onChange={handleInputChange} rows={2} className="gov-input w-full p-2 border rounded focus:ring-2 focus:ring-gov-navy"></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Additional Information <span className="text-gray-400 font-normal">(Optional)</span></label>
                  <textarea name="additionalInfo" value={formData.additionalInfo} onChange={handleInputChange} rows={2} className="gov-input w-full p-2 border rounded focus:ring-2 focus:ring-gov-navy"></textarea>
                </div>
              </div>
            </div>
            <div className="mt-6 flex gap-4 pt-4 border-t border-gray-100">
              <button onClick={loadSample} className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-md transition-colors">
                Try Sample
              </button>
              <button onClick={clearForm} className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-md transition-colors">
                Clear Form
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Step 2: Tasks */}
      {step < 3 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gov-charcoal mb-4">Step 2: Select Outputs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {TASKS.map((task) => {
              const isSelected = selectedTasks.includes(task.id);
              const Icon = task.icon;
              return (
                <div 
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={`
                    cursor-pointer p-4 rounded-lg border-2 flex items-start gap-3 transition-all
                    ${isSelected 
                      ? (task.highlight ? 'border-amber-500 bg-amber-50' : 'border-gov-navy bg-gov-navy/5') 
                      : 'border-gray-200 bg-white hover:border-gray-300'
                    }
                  `}
                >
                  <div className={`
                    p-2 rounded-md flex-shrink-0
                    ${isSelected 
                      ? (task.highlight ? 'bg-amber-100 text-amber-600' : 'bg-gov-navy/10 text-gov-navy') 
                      : 'bg-gray-100 text-gray-500'
                    }
                  `}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`font-medium ${isSelected ? (task.highlight ? 'text-amber-900' : 'text-gov-navy') : 'text-gray-700'}`}>
                      {task.label}
                    </h3>
                  </div>
                  <div className="ml-auto">
                    <div className={`
                      w-5 h-5 rounded border flex items-center justify-center
                      ${isSelected 
                        ? (task.highlight ? 'bg-amber-500 border-amber-500' : 'bg-gov-navy border-gov-navy') 
                        : 'border-gray-300'
                      }
                    `}>
                      {isSelected && <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          
          <button 
            onClick={generateOutput}
            disabled={selectedTasks.length === 0}
            className={`
              w-full py-3 rounded-lg font-bold text-white transition-colors
              ${selectedTasks.length > 0 ? 'bg-gov-navy hover:bg-gov-navy/90 shadow-md' : 'bg-gray-300 cursor-not-allowed'}
            `}
          >
            Generate Selected Documents
          </button>
        </div>
      )}

      {/* Step 3: Loading & Output */}
      {step === 3 && (
        <div className="mt-8">
          <AIProcessingIndicator show={isLoading} message="Preparing the official draft..." />

          {output && !isLoading && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 border-b border-gray-200 overflow-x-auto pb-2">
                {(Object.keys(output) as (keyof CommunicationOutput)[]).map((key) => {
                  if (!output[key]) return null;
                  const label = TASKS.find(t => t.id === key)?.label.replace('Generate ', '') || key;
                  return (
                    <button
                      key={key}
                      onClick={() => setActiveOutputTab(key)}
                      className={`
                        px-4 py-2 font-medium text-sm whitespace-nowrap border-b-2 transition-colors
                        ${activeOutputTab === key 
                          ? 'border-gov-navy text-gov-navy' 
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        }
                      `}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {renderOutputTabContent()}

              <WhatAIDid steps={[
                "Identified meeting details and participants from the provided information",
                "Organized key topics into a structured agenda format",
                "Converted informal meeting information into formal government language",
                "Applied standard Indian government office communication formats",
                "Created action point table with deadlines based on provided information",
                "Used [Reference Number] placeholder instead of inventing official numbers"
              ]} />

              <PromptPanel prompt={`You are a professional government administrative drafting assistant for an Indian state government office.\n\nBased ONLY on the information provided below, generate the requested official communication(s).\n\nRULES:\n- Do NOT invent reference numbers, officer names, or legal provisions.\n- Use [Reference Number] as a placeholder for official reference numbers.\n- Use formal government language appropriate for Indian administrative communications.\n- If any information is missing, use "Not provided" — do not guess.\n- Always include a disclaimer that this is an AI-generated draft.\n\nMeeting Information:\n${JSON.stringify(formData, null, 2)}\n\nTask(s) Requested: ${selectedTasks.join(', ')}`} />

              <ResponsibleAIAlert />
              <AuditFooter />

              <div className="flex gap-4 pt-4">
                <button onClick={reset} className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium rounded-md transition-colors">
                  Start Over
                </button>
                <button onClick={generateOutput} className="px-6 py-2 bg-gov-navy hover:bg-gov-navy/90 text-white font-medium rounded-md transition-colors">
                  Regenerate
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}



