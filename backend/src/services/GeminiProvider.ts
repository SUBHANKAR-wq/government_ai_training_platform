import { GoogleGenAI, Type, Schema } from '@google/genai';
import { AIService } from './AIService';
import { config } from '../config';
import {
  CommunicationInput,
  CommunicationOutput,
  DocumentAnalysis,
  Complaint,
  ProcessedComplaint,
  DataAnalysis
} from '../types';

export class GeminiProvider implements AIService {
  private ai: GoogleGenAI;
  private model: string;

  constructor() {
    if (!config.aiApiKey) {
      throw new Error('AI_API_KEY environment variable is not configured. Cannot initialize Gemini Provider.');
    }
    this.ai = new GoogleGenAI({ apiKey: config.aiApiKey });
    // Default to gemini-1.5-flash as the highly stable production model
    this.model = config.aiModel || 'gemini-1.5-flash';
  }

  async generateCommunication(input: CommunicationInput, tasks: string[]): Promise<CommunicationOutput> {
    const prompt = `You are a professional administrative drafting assistant for a government office in India.
Using ONLY the following meeting information:
- Department: ${input.departmentName}
- Title: ${input.meetingTitle}
- Date: ${input.meetingDate}
- Time: ${input.meetingTime}
- Venue: ${input.venue}
- Chairperson: ${input.chairperson}
- Participants: ${input.participants}
- Purpose: ${input.meetingPurpose}
- Topics: ${input.keyTopics}
- Instructions: ${input.instructions || 'None'}
- Additional Info: ${input.additionalInfo || 'None'}

Generate the requested administrative communications based on active tasks: ${tasks.join(', ')}.
RULES:
1. Always use formal, objective government-office formatting and layout.
2. For official letters or notices, use placeholder "[Reference Number]" instead of inventing references.
3. If a task is not requested, return null or empty for that field.

Provide your response in JSON format matching the schema.`;

    const responseSchema: Schema = {
      type: 'object' as any,
      properties: {
        letter: { type: 'string' as any, description: 'Formal letter inviting participants.' },
        notice: { type: 'string' as any, description: 'Official notice announcing the meeting.' },
        agenda: { type: 'string' as any, description: 'Structured meeting agenda items.' },
        actionPoints: {
          type: 'array' as any,
          items: {
            type: 'object' as any,
            properties: {
              slNo: { type: 'integer' as any },
              actionItem: { type: 'string' as any },
              responsibleOfficer: { type: 'string' as any },
              deadline: { type: 'string' as any },
              status: { type: 'string' as any }
            },
            required: ['slNo', 'actionItem', 'responsibleOfficer', 'deadline', 'status']
          }
        },
        followUp: { type: 'string' as any, description: 'Draft post-meeting follow up communication.' }
      }
    };

    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema
      }
    });

    if (!response.text) throw new Error('Empty response from Gemini API');
    return JSON.parse(response.text);
  }

  async analyzeDocument(text: string): Promise<DocumentAnalysis> {
    const prompt = `Analyze the following government document and extract key provisions, deadlines, responsible officers, departments, actions to be taken, and potential risks or points requiring attention:

${text}

Provide your response in JSON format matching the schema.`;

    const responseSchema: Schema = {
      type: 'object' as any,
      properties: {
        documentType: { type: 'string' as any },
        issuingAuthority: { type: 'string' as any },
        date: { type: 'string' as any },
        effectiveFrom: { type: 'string' as any },
        deadline: { type: 'string' as any },
        priority: { type: 'string' as any, enum: ['High', 'Medium', 'Low'] },
        summary: { type: 'string' as any },
        provisions: { type: 'array' as any, items: { type: 'string' as any } },
        departments: { type: 'array' as any, items: { type: 'string' as any } },
        actions: {
          type: 'array' as any,
          items: {
            type: 'object' as any,
            properties: {
              task: { type: 'string' as any },
              completed: { type: 'boolean' as any }
            },
            required: ['task', 'completed']
          }
        },
        responsibleOfficers: { type: 'array' as any, items: { type: 'string' as any } },
        deadlines: { type: 'array' as any, items: { type: 'string' as any } },
        risks: { type: 'array' as any, items: { type: 'string' as any } }
      },
      required: [
        'documentType', 'issuingAuthority', 'date', 'effectiveFrom', 'deadline',
        'priority', 'summary', 'provisions', 'departments', 'actions',
        'responsibleOfficers', 'deadlines', 'risks'
      ]
    };

    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema
      }
    });

    if (!response.text) throw new Error('Empty response from Gemini API');
    return JSON.parse(response.text);
  }

  async processGrievances(complaints: Complaint[]): Promise<ProcessedComplaint[]> {
    const prompt = `You are a Citizen Grievance Redressal Assistant for an Indian government office.
Process each of the following citizen complaints:
${JSON.stringify(complaints, null, 2)}

For each complaint, categorize it (e.g. Roads, Pension, Water Supply, Electricity, Revenue/Land, Public Distribution, etc.), assign priority (High, Medium, Low), extract key facts, create a 5-step action checklist, and draft a formal, empathetic response.

Provide your response in JSON format matching the schema.`;

    const responseSchema: Schema = {
      type: 'object' as any,
      properties: {
        processed: {
          type: 'array' as any,
          items: {
            type: 'object' as any,
            properties: {
              id: { type: 'string' as any },
              text: { type: 'string' as any },
              aiCategory: { type: 'string' as any },
              priority: { type: 'string' as any, enum: ['High', 'Medium', 'Low'] },
              priorityReason: { type: 'string' as any },
              factExtraction: {
                type: 'object' as any,
                properties: {
                  issue: { type: 'string' as any },
                  date: { type: 'string' as any },
                  location: { type: 'string' as any },
                  department: { type: 'string' as any },
                  requestedResolution: { type: 'string' as any },
                  existingAction: { type: 'string' as any },
                  missingInfo: { type: 'string' as any }
                },
                required: ['issue', 'date', 'location', 'department', 'requestedResolution', 'existingAction', 'missingInfo']
              },
              draftResponse: { type: 'string' as any },
              actionChecklist: {
                type: 'array' as any,
                items: {
                  type: 'object' as any,
                  properties: {
                    action: { type: 'string' as any },
                    responsibleUnit: { type: 'string' as any },
                    priority: { type: 'string' as any },
                    suggestedTimeline: { type: 'string' as any },
                    status: { type: 'string' as any }
                  },
                  required: ['action', 'responsibleUnit', 'priority', 'suggestedTimeline', 'status']
                }
              }
            },
            required: ['id', 'text', 'aiCategory', 'priority', 'priorityReason', 'factExtraction', 'draftResponse', 'actionChecklist']
          }
        }
      },
      required: ['processed']
    };

    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema
      }
    });

    if (!response.text) throw new Error('Empty response from Gemini API');
    const parsed = JSON.parse(response.text);
    return parsed.processed;
  }

  async analyzeDataset(data: any[], columns: string[], analysisType: string, customPrompt?: string): Promise<DataAnalysis> {
    const prompt = `You are a senior data analyst for government administrative operations.
Analyze this raw dataset:
Columns: ${columns.join(', ')}
Dataset samples: ${JSON.stringify(data.slice(0, 30), null, 2)}
Total Records in dataset: ${data.length}

Analysis Request: ${analysisType}.
Custom User Instructions: ${customPrompt || 'None'}.

Task:
1. Provide an overview of total records, columns, and verify values.
2. Group records to find the top categories, counting occurrences.
3. Identify open/pending cases, longest pending case durations, and high priority backlog.
4. Output trends, and write a detailed management briefing containing key findings, areas requiring attention, and suggested follow-ups.
5. Generate matching arrays for Category, Status, Priority distributions, and Monthly trends to feed charting engines.

Provide your response in JSON format matching the schema.`;

    const responseSchema: Schema = {
      type: 'object' as any,
      properties: {
        overview: {
          type: 'object' as any,
          properties: {
            totalRecords: { type: 'integer' as any },
            totalColumns: { type: 'integer' as any },
            missingValues: { type: 'integer' as any },
            dateRange: { type: 'string' as any }
          },
          required: ['totalRecords', 'totalColumns', 'missingValues', 'dateRange']
        },
        topCategories: {
          type: 'array' as any,
          items: {
            type: 'object' as any,
            properties: {
              name: { type: 'string' as any },
              count: { type: 'integer' as any },
              percentage: { type: 'integer' as any }
            },
            required: ['name', 'count', 'percentage']
          }
        },
        pendingCases: {
          type: 'object' as any,
          properties: {
            total: { type: 'integer' as any },
            longestPendingDays: { type: 'integer' as any },
            highPriorityPending: { type: 'integer' as any }
          },
          required: ['total', 'longestPendingDays', 'highPriorityPending']
        },
        trends: { type: 'array' as any, items: { type: 'string' as any } },
        managementBriefing: {
          type: 'object' as any,
          properties: {
            keyFindings: { type: 'array' as any, items: { type: 'string' as any } },
            areasRequiringAttention: { type: 'array' as any, items: { type: 'string' as any } },
            suggestedFollowUp: { type: 'array' as any, items: { type: 'string' as any } }
          },
          required: ['keyFindings', 'areasRequiringAttention', 'suggestedFollowUp']
        },
        chartData: {
          type: 'object' as any,
          properties: {
            categoryChart: {
              type: 'array' as any,
              items: {
                type: 'object' as any,
                properties: {
                  name: { type: 'string' as any },
                  count: { type: 'integer' as any }
                },
                required: ['name', 'count']
              }
            },
            statusChart: {
              type: 'array' as any,
              items: {
                type: 'object' as any,
                properties: {
                  name: { type: 'string' as any },
                  value: { type: 'integer' as any }
                },
                required: ['name', 'value']
              }
            },
            priorityChart: {
              type: 'array' as any,
              items: {
                type: 'object' as any,
                properties: {
                  name: { type: 'string' as any },
                  value: { type: 'integer' as any }
                },
                required: ['name', 'value']
              }
            },
            monthlyTrend: {
              type: 'array' as any,
              items: {
                type: 'object' as any,
                properties: {
                  month: { type: 'string' as any },
                  cases: { type: 'integer' as any },
                  resolved: { type: 'integer' as any }
                },
                required: ['month', 'cases', 'resolved']
              }
            }
          },
          required: ['categoryChart', 'statusChart', 'priorityChart']
        }
      },
      required: ['overview', 'topCategories', 'pendingCases', 'trends', 'managementBriefing', 'chartData']
    };

    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema
      }
    });

    if (!response.text) throw new Error('Empty response from Gemini API');
    return JSON.parse(response.text);
  }

  async extractCommunicationMetadata(text: string): Promise<any> {
    const prompt = `Extract meeting details from this raw text or document and map them to the fields. If a field is not found in the document, use a logical fallback or placeholder:
- departmentName
- meetingTitle
- meetingDate (in YYYY-MM-DD format if available, otherwise default to logical upcoming date like '2024-11-15')
- meetingTime (e.g. '10:00 AM')
- venue
- chairperson
- participants (comma separated list of departments or offices)
- meetingPurpose
- keyTopics (comma separated list of topics)
- instructions
- additionalInfo

Text:
${text}

Provide your response in JSON format matching the schema.`;

    const responseSchema: Schema = {
      type: 'object' as any,
      properties: {
        departmentName: { type: 'string' as any },
        meetingTitle: { type: 'string' as any },
        meetingDate: { type: 'string' as any },
        meetingTime: { type: 'string' as any },
        venue: { type: 'string' as any },
        chairperson: { type: 'string' as any },
        participants: { type: 'string' as any },
        meetingPurpose: { type: 'string' as any },
        keyTopics: { type: 'string' as any },
        instructions: { type: 'string' as any },
        additionalInfo: { type: 'string' as any }
      },
      required: [
        'departmentName', 'meetingTitle', 'meetingDate', 'meetingTime',
        'venue', 'chairperson', 'participants', 'meetingPurpose', 'keyTopics'
      ]
    };

    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema
      }
    });

    if (!response.text) throw new Error('Empty response from Gemini API');
    return JSON.parse(response.text);
  }

  async extractComplaints(text: string): Promise<Complaint[]> {
    const prompt = `Identify and extract distinct citizen complaints from this document text. Group them into a list of individual complaints (maximum 5).
For each complaint, generate:
- id (e.g. 'GR-EXT-101', 'GR-EXT-102')
- text (the actual raw complaint paragraph/sentence extracted)
- dateReceived (use current date format 'YYYY-MM-DD')
- status (default to 'Open')
- location (extract if mentioned, otherwise 'Not specified')
- additionalInfo (any extra contextual details)

Text:
${text}

Provide your response in JSON format matching the schema.`;

    const responseSchema: Schema = {
      type: 'object' as any,
      properties: {
        complaints: {
          type: 'array' as any,
          items: {
            type: 'object' as any,
            properties: {
              id: { type: 'string' as any },
              text: { type: 'string' as any },
              category: { type: 'string' as any },
              dateReceived: { type: 'string' as any },
              status: { type: 'string' as any },
              location: { type: 'string' as any },
              additionalInfo: { type: 'string' as any }
            },
            required: ['id', 'text', 'status', 'dateReceived']
          }
        }
      },
      required: ['complaints']
    };

    const response = await this.ai.models.generateContent({
      model: this.model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema
      }
    });

    if (!response.text) throw new Error('Empty response from Gemini API');
    const parsed = JSON.parse(response.text);
    return parsed.complaints;
  }
}
