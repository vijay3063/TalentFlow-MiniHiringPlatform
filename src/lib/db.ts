import Dexie, { Table } from 'dexie';
import { Job, Candidate, Assessment, CandidateResponse, HRTeamMember } from '../types';

export class TalentFlowDB extends Dexie {
  jobs!: Table<Job>;
  candidates!: Table<Candidate>;
  assessments!: Table<Assessment>;
  responses!: Table<CandidateResponse>;
  hrTeam!: Table<HRTeamMember>;

  constructor() {
    super('TalentFlowDB');
    this.version(1).stores({
      jobs: 'id, title, slug, status, order, createdAt',
      candidates: 'id, name, email, stage, jobId, createdAt',
      assessments: 'id, jobId, title, createdAt',
      responses: 'id, candidateId, assessmentId, createdAt',
      hrTeam: 'id, name, email'
    });
    
    // Version 2: Add updatedAt index to candidates table
    this.version(2).stores({
      jobs: 'id, title, slug, status, order, createdAt',
      candidates: 'id, name, email, stage, jobId, createdAt, updatedAt',
      assessments: 'id, jobId, title, createdAt',
      responses: 'id, candidateId, assessmentId, createdAt',
      hrTeam: 'id, name, email'
    });
  }
}

export const db = new TalentFlowDB();