import { useQuery, useMutation, useQueryClient } from 'react-query';
import { Job, PaginatedResponse } from '../types';
import { db } from '../lib/db';

interface JobsParams {
  search?: string;
  status?: string;
  page?: number;
  pageSize?: number;
  sort?: string;
}

// Production-compatible function to fetch jobs from IndexedDB
async function fetchJobsFromDB(params: JobsParams): Promise<PaginatedResponse<Job>> {
  const { search, status, page = 1, pageSize = 10, sort = 'order' } = params;
  
  console.log('🔍 Fetching jobs from IndexedDB with params:', params);
  
  try {
    // Get all jobs from IndexedDB
    let jobs = await db.jobs.orderBy(sort === 'order' ? 'order' : 'createdAt').toArray();
    console.log('📊 Total jobs in database:', jobs.length);
    
    // Apply search filter
    if (search) {
      jobs = jobs.filter(job => 
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
      );
      console.log('📊 Jobs after search filter:', jobs.length);
    }
    
    // Apply status filter
    if (status) {
      jobs = jobs.filter(job => job.status === status);
      console.log('📊 Jobs after status filter:', jobs.length);
    }

    // Apply pagination
    const total = jobs.length;
    const totalPages = Math.ceil(total / pageSize);
    const offset = (page - 1) * pageSize;
    const paginatedJobs = jobs.slice(offset, offset + pageSize);

    const response: PaginatedResponse<Job> = {
      data: paginatedJobs,
      total,
      page,
      pageSize,
      totalPages
    };

    console.log('✅ Jobs fetched successfully from IndexedDB:', response);
    return response;
  } catch (error) {
    console.error('❌ Error fetching jobs from IndexedDB:', error);
    throw new Error('Failed to fetch jobs from database');
  }
}

// Production-compatible function to create job in IndexedDB
async function createJobInDB(job: Partial<Job>): Promise<Job> {
  console.log('🔍 Creating job in IndexedDB:', job);
  
  try {
    // Check for duplicate slug
    const existingJob = await db.jobs.where('slug').equals(job.slug!).first();
    if (existingJob) {
      throw new Error('Slug must be unique');
    }

    const maxOrder = await db.jobs.orderBy('order').last();
    const newJob: Job = {
      ...job,
      id: crypto.randomUUID(),
      order: (maxOrder?.order || 0) + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    } as Job;

    await db.jobs.add(newJob);
    console.log('✅ Job created successfully in IndexedDB:', newJob);
    return newJob;
  } catch (error) {
    console.error('❌ Error creating job in IndexedDB:', error);
    throw error;
  }
}

// Production-compatible function to update job in IndexedDB
async function updateJobInDB({ id, ...updates }: Partial<Job> & { id: string }): Promise<Job> {
  console.log('🔍 Updating job in IndexedDB:', { id, updates });
  
  try {
    const job = await db.jobs.get(id);
    if (!job) {
      throw new Error('Job not found');
    }

    const updatedJob = { ...job, ...updates, updatedAt: new Date().toISOString() };
    await db.jobs.put(updatedJob);
    console.log('✅ Job updated successfully in IndexedDB:', updatedJob);
    return updatedJob;
  } catch (error) {
    console.error('❌ Error updating job in IndexedDB:', error);
    throw error;
  }
}

// Production-compatible function to reorder job in IndexedDB
async function reorderJobInDB({ id, newOrder }: { id: string; newOrder: number }): Promise<void> {
  console.log('🔍 Reordering job in IndexedDB:', { id, newOrder });
  
  try {
    const job = await db.jobs.get(id);
    if (!job) {
      throw new Error('Job not found');
    }

    await db.jobs.update(id, { order: newOrder, updatedAt: new Date().toISOString() });
    console.log('✅ Job reordered successfully in IndexedDB');
  } catch (error) {
    console.error('❌ Error reordering job in IndexedDB:', error);
    throw error;
  }
}

export function useJobs(params: JobsParams = {}) {
  return useQuery(
    ['jobs', params],
    () => fetchJobsFromDB(params),
    {
      keepPreviousData: true,
      staleTime: 30000,
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      refetchOnWindowFocus: false,
      refetchOnMount: true,
    }
  );
}

export function useCreateJob() {
  const queryClient = useQueryClient();
  
  return useMutation(
    createJobInDB,
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['jobs']);
      },
      onError: (error) => {
        console.error('Failed to create job:', error);
      },
    }
  );
}

export function useUpdateJob() {
  const queryClient = useQueryClient();
  
  return useMutation(
    updateJobInDB,
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['jobs']);
      },
    }
  );
}

export function useReorderJob() {
  const queryClient = useQueryClient();
  
  return useMutation(
    reorderJobInDB,
    {
      onError: () => {
        // Invalidate to restore previous state on error
        queryClient.invalidateQueries(['jobs']);
      },
    }
  );
}