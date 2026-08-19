export type SummaryLength = 'short' | 'medium' | 'long';
export type SummaryTone = 'executive' | 'academic' | 'actionable' | 'technical' | 'bullet_points';

export interface KeyPoint {
  id: string;
  title: string;
  description: string;
  category: 'finding' | 'metric' | 'decision' | 'action_item' | 'risk' | 'general';
  importance: 'high' | 'medium' | 'low';
}

export interface ImprovementSuggestion {
  id: string;
  area: 'Clarity & Readability' | 'Structure & Flow' | 'Missing Information' | 'Tone & Audience' | 'Data & Evidence' | 'Actionability';
  issue: string;
  suggestion: string;
  impact: 'high' | 'medium' | 'low';
  exampleFix?: string;
}

export interface ActionItem {
  id: string;
  task: string;
  owner?: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
}

export interface EntityOrMetric {
  label: string;
  value: string;
  category: 'financial' | 'date' | 'person' | 'organization' | 'metric' | 'other';
}

export interface DocumentAnalysisResult {
  documentName: string;
  documentType: string;
  fileSizeFormatted?: string;
  mimeType: string;
  extractedText: string;
  textWordCount: number;
  estimatedReadingTimeMinutes: number;
  language: string;
  sentiment: string;
  readabilityScore: number; // 0-100
  readabilityGrade: string; // e.g. "College Level", "High School", "Plain English"
  
  // Summary outputs
  summaryLength: SummaryLength;
  summaryTone: SummaryTone;
  summary: string;
  shortTldr: string;
  
  // Structured outputs
  keyPoints: KeyPoint[];
  improvementSuggestions: ImprovementSuggestion[];
  actionItems: ActionItem[];
  entitiesAndMetrics: EntityOrMetric[];
  
  // Timestamp
  processedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}

export interface SampleDocument {
  id: string;
  title: string;
  category: string;
  description: string;
  fileName: string;
  mimeType: string;
  content: string;
}
