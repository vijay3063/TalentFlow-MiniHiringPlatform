import { useQuery, useMutation, useQueryClient } from 'react-query';
import { Candidate, PaginatedResponse, CandidateStage } from '../types';
import { db } from '../lib/db';

interface CandidatesParams {
  search?: string;
  stage?: string;
  page?: number;
  pageSize?: number;
  sort?: string;
}

// Production-compatible function to fetch candidates from IndexedDB
async function fetchCandidatesFromDB(params: CandidatesParams): Promise<PaginatedResponse<Candidate>> {
  const { search, stage, page = 1, pageSize = 50, sort = 'createdAt' } = params;
  
  console.log('🔍 Fetching candidates from IndexedDB with params:', params);
  
  try {
    // Get all candidates from IndexedDB
    let candidates = await db.candidates.orderBy(sort).reverse().toArray();
    console.log('📊 Total candidates in database:', candidates.length);
    
    // Apply search filter
    if (search) {
      candidates = candidates.filter(candidate =>
        candidate.name.toLowerCase().includes(search.toLowerCase()) ||
        candidate.email.toLowerCase().includes(search.toLowerCase())
      );
      console.log('📊 Candidates after search filter:', candidates.length);
    }
    
    // Apply stage filter
    if (stage) {
      candidates = candidates.filter(candidate => candidate.stage === stage);
      console.log('📊 Candidates after stage filter:', candidates.length);
    }

    // Apply pagination
    const total = candidates.length;
    const totalPages = Math.ceil(total / pageSize);
    const offset = (page - 1) * pageSize;
    const paginatedCandidates = candidates.slice(offset, offset + pageSize);

    const response: PaginatedResponse<Candidate> = {
      data: paginatedCandidates,
      total,
      page,
      pageSize,
      totalPages
    };

    console.log('✅ Candidates fetched successfully from IndexedDB:', response);
    return response;
  } catch (error) {
    console.error('❌ Error fetching candidates from IndexedDB:', error);
    throw new Error('Failed to fetch candidates from database');
  }
}

// Production-compatible function to update candidate in IndexedDB
async function updateCandidateInDB({ id, ...updates }: Partial<Candidate> & { id: string }): Promise<Candidate> {
  console.log('🔍 Updating candidate in IndexedDB:', { id, updates });
  
  try {
    const candidate = await db.candidates.get(id);
    if (!candidate) {
      throw new Error('Candidate not found');
    }

    const updatedCandidate = { 
      ...candidate, 
      ...updates, 
      updatedAt: new Date().toISOString() 
    };
    await db.candidates.put(updatedCandidate);
    console.log('✅ Candidate updated successfully in IndexedDB:', updatedCandidate);
    return updatedCandidate;
  } catch (error) {
    console.error('❌ Error updating candidate in IndexedDB:', error);
    throw error;
  }
}

// Production-compatible function to get candidate timeline from IndexedDB
async function getCandidateTimelineFromDB(candidateId: string): Promise<any[]> {
  console.log('🔍 Fetching candidate timeline from IndexedDB:', candidateId);
  
  try {
    const candidate = await db.candidates.get(candidateId);
    
    if (!candidate) {
      throw new Error('Candidate not found');
    }

    // Mock timeline data based on candidate data
    const timeline = [
      {
        id: '1',
        event: 'Application Received',
        stage: 'applied',
        timestamp: candidate.createdAt,
        author: 'System'
      },
      {
        id: '2',
        event: `Moved to ${candidate.stage}`,
        stage: candidate.stage,
        timestamp: candidate.updatedAt,
        author: 'HR Team'
      }
    ];

    console.log('✅ Candidate timeline fetched successfully from IndexedDB:', timeline);
    return timeline;
  } catch (error) {
    console.error('❌ Error fetching candidate timeline from IndexedDB:', error);
    throw error;
  }
}

export function useCandidates(params: CandidatesParams = {}) {
  return useQuery(
    ['candidates', params],
    () => fetchCandidatesFromDB(params),
    {
      keepPreviousData: true,
      staleTime: 30000,
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      onError: (error) => {
        console.error('❌ Candidates Query Error:', error);
      }
    }
  );
}

export function useUpdateCandidate() {
  const queryClient = useQueryClient();
  
  return useMutation(
    updateCandidateInDB,
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['candidates']);
      },
    }
  );
}

export function useCandidateTimeline(candidateId: string) {
  return useQuery(
    ['candidate-timeline', candidateId],
    () => getCandidateTimelineFromDB(candidateId),
    {
      staleTime: 60000,
    }
  );
}