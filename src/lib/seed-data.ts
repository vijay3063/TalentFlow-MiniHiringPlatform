import { v4 as uuidv4 } from 'uuid';
import { Job, Candidate, Assessment, HRTeamMember } from '../types';
import { db } from './db';

const jobTitles = [
  'Senior Frontend Developer',
  'Backend Engineer',
  'Product Manager',
  'UX/UI Designer',
  'DevOps Engineer',
  'Data Scientist',
  'Marketing Manager',
  'Sales Representative',
  'Customer Success Manager',
  'Quality Assurance Engineer',
  'Mobile App Developer',
  'Technical Writer',
  'Business Analyst',
  'Project Manager',
  'Security Engineer',
  'Machine Learning Engineer',
  'Content Marketing Specialist',
  'HR Business Partner',
  'Financial Analyst',
  'Operations Manager',
  'Full Stack Developer',
  'Cloud Architect',
  'Scrum Master',
  'Growth Hacker',
  'Brand Manager'
];

const tags = [
  'Remote', 'On-site', 'Hybrid', 'Senior', 'Junior', 'Mid-level',
  'React', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes',
  'Marketing', 'Sales', 'Design', 'Engineering', 'Product',
  'Full-time', 'Contract', 'Urgent', 'New Team'
];

const firstNames = [
  'Vijay', 'Vardhan', 'Ravi', 'Teja', 'Bhagya', 'Sree', 'Masirapa', 'Lkashmana',
  'Lakshmi', 'Siva', 'Nageshwara', 'Nagu', 'Kumar', 'Swarna', 'Divya',
  'Sai', 'Suman', 'Singh', 'Rahul', 'Dharma', 'Telugu', 'Kakinada',
  'Raj', 'Tarun', 'Arun', 'Karthik', 'Roy', 'Ajay', 'Iswarya', 'Roopa'
];

const lastNames = [
  'Smith', 'Peddi', 'Reddy', 'Yadav', 'Kapuu', 'Garcia', 'Miller',
  'Jr', 'Martin', 'Rao', 'David', 'Ganga', 'Kaki',
  'Wilson', 'Bolt', 'Thomas', 'Jon', 'Vara', 'Kenshikh', 'Nari',
  'Dinesh', 'Balaji', 'Tata', 'Varahi', 'Harish', 'Kumari', 'Charan'
];

const stages = ['applied', 'screen', 'tech', 'offer', 'hired', 'rejected'] as const;

const candidateNotes = [
  "Strong technical background.",
  "Needs improvement in communication.",
  "Excellent cultural fit.",
  "Has prior industry experience.",
  "Quick learner and adaptive.",
  "Requires mentoring for leadership.",
  "Great at problem-solving.",
  "Good potential for growth."
];

function randomChoice<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function randomChoices<T>(array: T[], count: number, seed?: number): T[] {
  const result = [];
  const usedIndices = new Set<number>();
  let currentSeed = seed || 0;
  
  for (let i = 0; i < count && usedIndices.size < array.length; i++) {
    const index = (currentSeed + i) % array.length;
    if (!usedIndices.has(index)) {
      result.push(array[index]);
      usedIndices.add(index);
    } else {
      let nextIndex = (index + 1) % array.length;
      while (usedIndices.has(nextIndex) && usedIndices.size < array.length) {
        nextIndex = (nextIndex + 1) % array.length;
      }
      if (!usedIndices.has(nextIndex)) {
        result.push(array[nextIndex]);
        usedIndices.add(nextIndex);
      }
    }
  }
  
  return result;
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-');
}

export async function seedDatabase() {
  console.log('🌱 Starting database seeding...');
  
  const existingJobs = await db.jobs.count();
  console.log(`📊 Existing jobs count: ${existingJobs}`);
  
  if (existingJobs > 0) {
    console.log('✅ Database already seeded, skipping...');
    return;
  }

  // Seed HR Team
  const hrTeam: HRTeamMember[] = [
    { id: uuidv4(), name: 'Alice Cooper', email: 'alice@company.com', role: 'HR Manager' },
    { id: uuidv4(), name: 'Bob Wilson', email: 'bob@company.com', role: 'Senior Recruiter' },
    { id: uuidv4(), name: 'Charlie Brown', email: 'charlie@company.com', role: 'Talent Acquisition Lead' },
    { id: uuidv4(), name: 'Diana Prince', email: 'diana@company.com', role: 'Recruiting Coordinator' }
  ];
  await db.hrTeam.bulkAdd(hrTeam);

  // Seed Jobs (20 active, 5 archived)
  const jobs: Job[] = jobTitles.map((title, index) => ({
    id: uuidv4(),
    title,
    slug: generateSlug(title),
    status: index < 20 ? 'active' : 'archived',
    tags: randomChoices(tags, (index % 4) + 1, index),
    order: index,
    createdAt: new Date(Date.now() - (index * 24 * 60 * 60 * 1000)).toISOString(),
    updatedAt: new Date().toISOString()
  }));
  await db.jobs.bulkAdd(jobs);

  // Seed 1500 Candidates
  const candidates: Candidate[] = [];
  for (let i = 0; i < 1500; i++) {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[i % lastNames.length];
    const stage = stages[i % stages.length];
    const job = jobs[i % jobs.length];
    const note = randomChoice(candidateNotes);
    
    candidates.push({
      id: uuidv4(),
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@email.com`,
      stage,
      jobId: job.id,
      createdAt: new Date(Date.now() - (i * 60 * 60 * 1000)).toISOString(), // 1 hour apart
      updatedAt: new Date(Date.now() - (i * 30 * 60 * 1000)).toISOString(), // 30 minutes apart for updatedAt
      notes: [{
        id: uuidv4(),
        content: note,
        mentions: [],
        createdAt: new Date().toISOString(),
        author: 'System'
      }]
    });
  }
  await db.candidates.bulkAdd(candidates);

  // Seed Assessments (unchanged)
  const assessments: Assessment[] = [
    {
      id: uuidv4(),
      jobId: jobs[0].id,
      title: 'Frontend Technical Assessment',
      sections: [
        {
          id: uuidv4(),
          title: 'Technical Knowledge',
          questions: [
            {
              id: uuidv4(),
              type: 'single-choice',
              title: 'Which of the following is NOT a React Hook?',
              required: true,
              options: ['useState', 'useEffect', 'useContext', 'useClass']
            },
            {
              id: uuidv4(),
              type: 'multi-choice',
              title: 'Which CSS frameworks have you worked with?',
              required: false,
              options: ['Tailwind CSS', 'Bootstrap', 'Material-UI', 'Bulma', 'Foundation']
            },
            {
              id: uuidv4(),
              type: 'numeric',
              title: 'How many years of React experience do you have?',
              required: true,
              validation: { min: 0, max: 20 }
            }
          ]
        },
        {
          id: uuidv4(),
          title: 'Code Review',
          questions: [
            {
              id: uuidv4(),
              type: 'long-text',
              title: 'Review this React component and suggest improvements',
              description: 'const Component = () => { const [data, setData] = useState(); useEffect(() => { fetch("/api/data").then(r => r.json()).then(setData); }, []); return <div>{data?.map(item => <div key={item.id}>{item.name}</div>)}</div>; };',
              required: true,
              validation: { maxLength: 1000 }
            },
            {
              id: uuidv4(),
              type: 'file-upload',
              title: 'Upload a sample React component you\'ve built',
              required: false
            }
          ]
        }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: uuidv4(),
      jobId: jobs[1].id,
      title: 'Backend Engineering Assessment',
      sections: [
        {
          id: uuidv4(),
          title: 'System Design',
          questions: [
            {
              id: uuidv4(),
              type: 'single-choice',
              title: 'What is your preferred database for high-read workloads?',
              required: true,
              options: ['PostgreSQL', 'MongoDB', 'Redis', 'Cassandra']
            },
            {
              id: uuidv4(),
              type: 'long-text',
              title: 'Design a RESTful API for a social media platform',
              required: true,
              validation: { maxLength: 2000 }
            },
            {
              id: uuidv4(),
              type: 'short-text',
              title: 'What\'s your experience with microservices?',
              required: false,
              validation: { maxLength: 200 }
            }
          ]
        }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: uuidv4(),
      jobId: jobs[2].id,
      title: 'Product Management Assessment',
      sections: [
        {
          id: uuidv4(),
          title: 'Product Strategy',
          questions: [
            {
              id: uuidv4(),
              type: 'long-text',
              title: 'How would you prioritize features for a new mobile app?',
              required: true,
              validation: { maxLength: 1500 }
            },
            {
              id: uuidv4(),
              type: 'multi-choice',
              title: 'Which metrics do you track for product success?',
              required: true,
              options: ['DAU/MAU', 'Retention Rate', 'NPS', 'Revenue per User', 'Conversion Rate']
            },
            {
              id: uuidv4(),
              type: 'single-choice',
              title: 'How do you handle conflicting stakeholder requirements?',
              required: true,
              options: [
                'Data-driven prioritization',
                'Senior stakeholder decision',
                'Team voting',
                'Compromise solution'
              ]
            }
          ]
        }
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];
  await db.assessments.bulkAdd(assessments);

  // Verify seeding
  const finalJobCount = await db.jobs.count();
  const finalCandidateCount = await db.candidates.count();
  const finalAssessmentCount = await db.assessments.count();
  const finalHRTeamCount = await db.hrTeam.count();
  const activeJobs = await db.jobs.where('status').equals('active').count();
  const archivedJobs = await db.jobs.where('status').equals('archived').count();

  console.log('✅ Database seeded successfully!');
  console.log(`📊 Final counts:`, {
    jobs: finalJobCount,
    activeJobs,
    archivedJobs,
    candidates: finalCandidateCount,
    assessments: finalAssessmentCount,
    hrTeam: finalHRTeamCount
  });
}

// Force reseed
export async function forceSeedDatabase() {
  console.log('🔄 Force seeding database...');
  await db.jobs.clear();
  await db.candidates.clear();
  await db.assessments.clear();
  await db.hrTeam.clear();
  await seedDatabase();
}

// Handle database migration and reseeding
export async function handleDatabaseMigration() {
  try {
    // Check if we need to reseed due to schema changes
    const existingCandidates = await db.candidates.count();
    
    if (existingCandidates > 0) {
      // Check if candidates have proper updatedAt values
      const sampleCandidate = await db.candidates.limit(1).first();
      
      if (sampleCandidate && sampleCandidate.updatedAt === sampleCandidate.createdAt) {
        console.log('🔄 Database schema updated - reseeding candidates with proper updatedAt values...');
        await forceSeedDatabase();
      } else {
        console.log('✅ Database schema is up to date');
      }
    } else {
      console.log('🌱 No existing data - seeding fresh database...');
      await seedDatabase();
    }
  } catch (error) {
    console.error('❌ Database migration error:', error);
    // Fallback to force reseed
    await forceSeedDatabase();
  }
}

// Utility function to clear all IndexedDB data (for debugging)
export async function clearAllData() {
  console.log('🗑️ Clearing all IndexedDB data...');
  await db.jobs.clear();
  await db.candidates.clear();
  await db.assessments.clear();
  await db.hrTeam.clear();
  console.log('✅ All data cleared');
}

// Make functions available globally for debugging
if (typeof window !== 'undefined') {
  (window as any).clearAllData = clearAllData;
  (window as any).forceSeedDatabase = forceSeedDatabase;
  (window as any).handleDatabaseMigration = handleDatabaseMigration;
}
