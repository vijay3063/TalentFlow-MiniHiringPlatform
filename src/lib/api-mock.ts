import { setupWorker } from 'msw/browser';
import { http } from 'msw';
import { db } from './db';
import { Job, Candidate, Assessment, PaginatedResponse, ApiError } from '../types';

// Simulate network latency and errors
const simulateLatency = () => Math.random() * 1000 + 200;
const shouldSimulateError = () => Math.random() < 0.01; // 1% error rate for testing

const createErrorResponse = (message: string, status = 500) => {
  if (shouldSimulateError()) {
    return new Response(
      JSON.stringify({ message, code: 'SIMULATED_ERROR' }),
      { status, headers: { 'Content-Type': 'application/json' } }
    );
  }
  return null;
};

export const apiHandlers = [
  // Health check endpoint
  http.get('/api/health', async () => {
    return Response.json({ status: 'ok', timestamp: new Date().toISOString() });
  }),

  // Jobs endpoints
  http.get('/api/jobs', async ({ request }) => {
    try {
      console.log('🔍 Jobs API called with URL:', request.url);
      await new Promise(resolve => setTimeout(resolve, simulateLatency()));
      
      const error = createErrorResponse('Failed to fetch jobs');
      if (error) {
        console.log('⚠️ Simulated error returned for jobs API');
        return error;
      }

      const url = new URL(request.url);
      const search = url.searchParams.get('search') || '';
      const status = url.searchParams.get('status') || '';
      const page = parseInt(url.searchParams.get('page') || '1');
      const pageSize = parseInt(url.searchParams.get('pageSize') || '10');
      const sort = url.searchParams.get('sort') || 'order';

      console.log('📊 Fetching jobs from database with sort:', sort);
      let jobs = await db.jobs.orderBy(sort === 'order' ? 'order' : 'createdAt').toArray();
      console.log('📊 Total jobs in database:', jobs.length);
      
      if (search) {
        jobs = jobs.filter(job => 
          job.title.toLowerCase().includes(search.toLowerCase()) ||
          job.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
        );
        console.log('📊 Jobs after search filter:', jobs.length);
      }
      
      if (status) {
        jobs = jobs.filter(job => job.status === status);
        console.log('📊 Jobs after status filter:', jobs.length);
      }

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

      return Response.json(response);
    } catch (error) {
      console.error('Jobs API Error:', error);
      return new Response(
        JSON.stringify({ 
          error: 'Failed to fetch jobs', 
          message: error instanceof Error ? error.message : 'Unknown error',
          code: 'JOBS_FETCH_ERROR'
        }),
        { 
          status: 500, 
          headers: { 'Content-Type': 'application/json' } 
        }
      );
    }
  }),

  http.post('/api/jobs', async ({ request }) => {
    await new Promise(resolve => setTimeout(resolve, simulateLatency()));
    
    const error = createErrorResponse('Failed to create job');
    if (error) return error;

    const job = await request.json() as Partial<Job>;
    
    // Check for duplicate slug
    const existingJob = await db.jobs.where('slug').equals(job.slug!).first();
    if (existingJob) {
      return new Response(
        JSON.stringify({ message: 'Slug must be unique', code: 'DUPLICATE_SLUG' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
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
    return Response.json(newJob);
  }),

  http.patch('/api/jobs/:id', async ({ request, params }) => {
    await new Promise(resolve => setTimeout(resolve, simulateLatency()));
    
    const error = createErrorResponse('Failed to update job');
    if (error) return error;

    const { id } = params;
    const updates = await request.json() as Partial<Job>;
    
    const job = await db.jobs.get(id as string);
    if (!job) {
      return new Response(
        JSON.stringify({ message: 'Job not found' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const updatedJob = { ...job, ...updates, updatedAt: new Date().toISOString() };
    await db.jobs.put(updatedJob);
    
    return Response.json(updatedJob);
  }),

  http.patch('/api/jobs/:id/reorder', async ({ request, params }) => {
    await new Promise(resolve => setTimeout(resolve, simulateLatency()));
    
    // Higher error rate for reorder to test rollback
    if (Math.random() < 0.15) {
      return new Response(
        JSON.stringify({ message: 'Reorder operation failed', code: 'REORDER_ERROR' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const { id } = params;
    const { newOrder } = await request.json() as { newOrder: number };
    
    const job = await db.jobs.get(id as string);
    if (!job) {
      return new Response(
        JSON.stringify({ message: 'Job not found' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }

    await db.jobs.update(id as string, { order: newOrder, updatedAt: new Date().toISOString() });
    
    return Response.json({ success: true });
  }),

  // Candidates endpoints
  http.get('/api/candidates', async ({ request }) => {
    await new Promise(resolve => setTimeout(resolve, simulateLatency()));
    
    const error = createErrorResponse('Failed to fetch candidates');
    if (error) return error;

    const url = new URL(request.url);
    const search = url.searchParams.get('search') || '';
    const stage = url.searchParams.get('stage') || '';
    const page = parseInt(url.searchParams.get('page') || '1');
    const pageSize = parseInt(url.searchParams.get('pageSize') || '50');
    const sort = url.searchParams.get('sort') || 'createdAt';

    let candidates = await db.candidates.orderBy(sort).reverse().toArray();
    
    if (search) {
      candidates = candidates.filter(candidate =>
        candidate.name.toLowerCase().includes(search.toLowerCase()) ||
        candidate.email.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    if (stage) {
      candidates = candidates.filter(candidate => candidate.stage === stage);
    }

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

    return Response.json(response);
  }),

  http.patch('/api/candidates/:id', async ({ request, params }) => {
    await new Promise(resolve => setTimeout(resolve, simulateLatency()));
    
    const error = createErrorResponse('Failed to update candidate');
    if (error) return error;

    const { id } = params;
    const updates = await request.json() as Partial<Candidate>;
    
    const candidate = await db.candidates.get(id as string);
    if (!candidate) {
      return new Response(
        JSON.stringify({ message: 'Candidate not found' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const updatedCandidate = { 
      ...candidate, 
      ...updates, 
      updatedAt: new Date().toISOString() 
    };
    await db.candidates.put(updatedCandidate);
    
    return Response.json(updatedCandidate);
  }),

  http.get('/api/candidates/:id/timeline', async ({ params }) => {
    await new Promise(resolve => setTimeout(resolve, simulateLatency()));
    
    const { id } = params;
    const candidate = await db.candidates.get(id as string);
    
    if (!candidate) {
      return new Response(
        JSON.stringify({ message: 'Candidate not found' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Mock timeline data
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
        event: 'Moved to Screening',
        stage: 'screen',
        timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
        author: 'Alice Cooper'
      }
    ];

    return Response.json(timeline);
  }),

  // Assessments endpoints
  http.get('/api/assessments/:jobId', async ({ params }) => {
    await new Promise(resolve => setTimeout(resolve, simulateLatency()));
    
    const { jobId } = params;
    const assessment = await db.assessments.where('jobId').equals(jobId as string).first();
    
    return Response.json(assessment || null);
  }),

  http.put('/api/assessments/:jobId', async ({ request, params }) => {
    await new Promise(resolve => setTimeout(resolve, simulateLatency()));
    
    const error = createErrorResponse('Failed to save assessment');
    if (error) return error;

    const { jobId } = params;
    const assessment = await request.json() as Assessment;
    
    const existing = await db.assessments.where('jobId').equals(jobId as string).first();
    
    if (existing) {
      await db.assessments.put({ ...assessment, updatedAt: new Date().toISOString() });
    } else {
      await db.assessments.add({
        ...assessment,
        id: crypto.randomUUID(),
        jobId: jobId as string,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
    
    return Response.json({ success: true });
  }),

  // HR Team for mentions
  http.get('/api/hr-team', async () => {
    const team = await db.hrTeam.toArray();
    return Response.json(team);
  }),
];

export const worker = setupWorker(...apiHandlers);