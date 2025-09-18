import { useQuery, useMutation, useQueryClient } from 'react-query';
import { Assessment } from '../types';
import { db } from '../lib/db';

// Fallback assessment data
const getFallbackAssessment = (jobId: string): Assessment => ({
  id: 'fallback-assessment',
  jobId,
  title: 'Technical Assessment',
  sections: [
    {
      id: 'section-1',
      title: 'Technical Knowledge',
      questions: [
        {
          id: 'q1',
          type: 'single-choice',
          title: 'What is your primary programming language?',
          required: true,
          options: ['JavaScript', 'Python', 'Java', 'C++', 'Go']
        },
        {
          id: 'q2',
          type: 'multi-choice',
          title: 'Which frameworks have you worked with?',
          required: false,
          options: ['React', 'Vue.js', 'Angular', 'Node.js', 'Express']
        },
        {
          id: 'q3',
          type: 'numeric',
          title: 'Years of experience?',
          required: true,
          validation: { min: 0, max: 20 }
        }
      ]
    },
    {
      id: 'section-2',
      title: 'Problem Solving',
      questions: [
        {
          id: 'q4',
          type: 'long-text',
          title: 'Describe a challenging problem you solved recently',
          required: true,
          validation: { maxLength: 1000 }
        }
      ]
    }
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString()
});

// Production-compatible function to fetch assessment from IndexedDB
async function fetchAssessmentFromDB(jobId: string): Promise<Assessment | null> {
  console.log('🔍 Fetching assessment from IndexedDB for jobId:', jobId);
  
  try {
    const assessment = await db.assessments.where('jobId').equals(jobId).first();
    
    if (assessment) {
      console.log('✅ Assessment fetched successfully from IndexedDB:', assessment);
      return assessment;
    } else {
      console.log('📝 No assessment found, returning fallback assessment');
      return getFallbackAssessment(jobId);
    }
  } catch (error) {
    console.error('❌ Error fetching assessment from IndexedDB:', error);
    console.log('🔄 Using fallback assessment data...');
    return getFallbackAssessment(jobId);
  }
}

// Production-compatible function to save assessment to IndexedDB
async function saveAssessmentToDB({ jobId, assessment }: { jobId: string; assessment: Assessment }): Promise<void> {
  console.log('🔍 Saving assessment to IndexedDB:', { jobId, assessment });
  
  try {
    const existing = await db.assessments.where('jobId').equals(jobId).first();
    
    if (existing) {
      await db.assessments.put({ ...assessment, updatedAt: new Date().toISOString() });
      console.log('✅ Assessment updated successfully in IndexedDB');
    } else {
      await db.assessments.add({
        ...assessment,
        id: crypto.randomUUID(),
        jobId: jobId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      console.log('✅ Assessment created successfully in IndexedDB');
    }
  } catch (error) {
    console.error('❌ Error saving assessment to IndexedDB:', error);
    throw error;
  }
}

// Production-compatible function to fetch HR team from IndexedDB
async function fetchHRTeamFromDB(): Promise<any[]> {
  console.log('🔍 Fetching HR team from IndexedDB');
  
  try {
    const team = await db.hrTeam.toArray();
    
    if (team.length > 0) {
      console.log('✅ HR team fetched successfully from IndexedDB:', team);
      return team;
    } else {
      console.log('🔄 No HR team found, using fallback data...');
      return [
        {
          id: 'hr-1',
          name: 'Alice Cooper',
          email: 'alice@company.com',
          role: 'HR Manager'
        },
        {
          id: 'hr-2',
          name: 'Bob Wilson',
          email: 'bob@company.com',
          role: 'Senior Recruiter'
        },
        {
          id: 'hr-3',
          name: 'Charlie Brown',
          email: 'charlie@company.com',
          role: 'Talent Acquisition Lead'
        }
      ];
    }
  } catch (error) {
    console.error('❌ Error fetching HR team from IndexedDB:', error);
    console.log('🔄 Using fallback HR team data...');
    return [
      {
        id: 'hr-1',
        name: 'Alice Cooper',
        email: 'alice@company.com',
        role: 'HR Manager'
      },
      {
        id: 'hr-2',
        name: 'Bob Wilson',
        email: 'bob@company.com',
        role: 'Senior Recruiter'
      },
      {
        id: 'hr-3',
        name: 'Charlie Brown',
        email: 'charlie@company.com',
        role: 'Talent Acquisition Lead'
      }
    ];
  }
}

export function useAssessment(jobId: string) {
  return useQuery(
    ['assessment', jobId],
    () => fetchAssessmentFromDB(jobId),
    {
      staleTime: 60000,
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      onError: (error) => {
        console.error('❌ Assessment Query Error:', error);
      }
    }
  );
}

export function useSaveAssessment() {
  const queryClient = useQueryClient();
  
  return useMutation(
    saveAssessmentToDB,
    {
      onSuccess: (_, { jobId }) => {
        queryClient.invalidateQueries(['assessment', jobId]);
      },
    }
  );
}

export function useHRTeam() {
  return useQuery(
    ['hr-team'],
    fetchHRTeamFromDB,
    {
      staleTime: 300000, // 5 minutes
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      onError: (error) => {
        console.error('❌ HR Team Query Error:', error);
      }
    }
  );
}