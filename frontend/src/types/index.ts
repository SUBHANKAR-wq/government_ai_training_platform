// Module 1 - Communication
export interface CommunicationFormData {
  departmentName: string;
  meetingTitle: string;
  meetingDate: string;
  meetingTime: string;
  venue: string;
  chairperson: string;
  participants: string;
  meetingPurpose: string;
  keyTopics: string;
  instructions: string;
  additionalInfo: string;
}

export type CommunicationTask = 'letter' | 'notice' | 'agenda' | 'actionPoints' | 'followUp' | 'complete';

export interface CommunicationOutput {
  letter?: string;
  notice?: string;
  agenda?: string;
  actionPoints?: ActionPoint[];
  followUp?: string;
}

export interface ActionPoint {
  slNo: number;
  actionItem: string;
  responsibleOfficer: string;
  deadline: string;
  status: string;
}

// Module 2 - Summary
export interface DocumentAnalysis {
  documentType: string;
  issuingAuthority: string;
  date: string;
  effectiveFrom: string;
  deadline: string;
  priority: 'High' | 'Medium' | 'Low';
  summary: string;
  provisions: string[];
  departments: string[];
  actions: { task: string; completed: boolean }[];
  responsibleOfficers: string[];
  deadlines: string[];
  risks: string[];
}

// Module 3 - Grievance
export interface Complaint {
  id: string;
  text: string;
  category?: string;
  dateReceived?: string;
  status?: string;
  location?: string;
  additionalInfo?: string;
}

export interface ProcessedComplaint extends Complaint {
  aiCategory: string;
  priority: 'High' | 'Medium' | 'Low';
  priorityReason: string;
  factExtraction: {
    issue: string;
    date: string;
    location: string;
    department: string;
    requestedResolution: string;
    existingAction: string;
    missingInfo: string;
  };
  draftResponse: string;
  actionChecklist: {
    action: string;
    responsibleUnit: string;
    priority: string;
    suggestedTimeline: string;
    status: string;
  }[];
}

// Module 4 - Data Analysis
export interface DataAnalysis {
  overview: {
    totalRecords: number;
    totalColumns: number;
    missingValues: number;
    dateRange: string;
  };
  topCategories: { name: string; count: number; percentage: number }[];
  pendingCases: {
    total: number;
    longestPendingDays: number;
    highPriorityPending: number;
  };
  trends: string[];
  managementBriefing: {
    keyFindings: string[];
    areasRequiringAttention: string[];
    suggestedFollowUp: string[];
  };
  chartData: {
    categoryChart: { name: string; count: number }[];
    statusChart: { name: string; value: number }[];
    priorityChart: { name: string; value: number }[];
    monthlyTrend?: { month: string; cases: number; resolved: number }[];
  };
}

export type AppMode = 'demo' | 'api';

export interface AppState {
  mode: AppMode;
  currentModule: string;
  sidebarOpen: boolean;
}
