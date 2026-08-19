import {
  CommunicationInput,
  CommunicationOutput,
  DocumentAnalysis,
  Complaint,
  ProcessedComplaint,
  DataAnalysis
} from '../types';

export interface AIService {
  generateCommunication(input: CommunicationInput, tasks: string[]): Promise<CommunicationOutput>;
  analyzeDocument(text: string): Promise<DocumentAnalysis>;
  processGrievances(complaints: Complaint[]): Promise<ProcessedComplaint[]>;
  analyzeDataset(data: any[], columns: string[], analysisType: string, customPrompt?: string): Promise<DataAnalysis>;
  extractCommunicationMetadata(text: string): Promise<any>;
  extractComplaints(text: string): Promise<Complaint[]>;
}
