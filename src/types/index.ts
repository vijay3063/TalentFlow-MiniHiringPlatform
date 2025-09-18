export interface Job {
  id: string;
  title: string;
  slug: string;
  status: 'active' | 'archived';
  tags: string[];
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  stage: CandidateStage;
  jobId: string;
  createdAt: string;
  updatedAt: string;
  notes: Note[];
}

export interface Note {
  id: string;
  content: string;
  mentions: string[];
  createdAt: string;
  author: string;
}

export type CandidateStage = 
  | 'applied' 
  | 'screen' 
  | 'tech' 
  | 'offer' 
  | 'hired' 
  | 'rejected';

export interface Assessment {
  id: string;
  jobId: string;
  title: string;
  sections: AssessmentSection[];
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentSection {
  id: string;
  title: string;
  questions: Question[];
}

export interface Question {
  id: string;
  type: QuestionType;
  title: string;
  description?: string;
  required: boolean;
  options?: string[];
  validation?: ValidationRule;
  conditionalLogic?: ConditionalRule;
}

export type QuestionType = 
  | 'single-choice'
  | 'multi-choice' 
  | 'short-text'
  | 'long-text'
  | 'numeric'
  | 'file-upload';

export interface ValidationRule {
  min?: number;
  max?: number;
  maxLength?: number;
  pattern?: string;
}

export interface ConditionalRule {
  dependsOn: string;
  condition: 'equals' | 'not-equals' | 'contains';
  value: string;
}

export interface CandidateResponse {
  id: string;
  candidateId: string;
  assessmentId: string;
  responses: { [questionId: string]: any };
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: any;
}

export interface HRTeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
}