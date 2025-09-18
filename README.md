# TalentFlow - Mini Hiring Platform

A comprehensive React-based hiring platform simulation for HR teams, featuring job management, candidate tracking, and assessment building.

## 🚀 Features

### Jobs Module
- **Jobs Board**: Paginated list with filtering by title, status, and tags
- **Drag & Drop Reordering**: Optimistic UI updates with rollback on API failure
- **CRUD Operations**: Create, edit, archive/unarchive jobs
- **Validation**: Required title, unique slug validation
- **Deep Linking**: Direct access to jobs via `/jobs/:jobId`

### Candidates Module
- **Virtualized List**: High-performance rendering for 1000+ candidates
- **Advanced Search**: Client-side search by name/email with server-side stage filtering
- **Kanban Board**: Drag-and-drop stage management (Applied → Screen → Tech → Offer → Hired/Rejected)
- **Candidate Profiles**: Timeline view of status changes with routing
- **Notes & Mentions**: @mentions support with HR team suggestions

### Assessments Module
- **Assessment Builder**: Per-job assessment creation with live preview
- **Question Types**: Single-choice, multi-choice, short text, long text, numeric, file upload (stub)
- **Conditional Logic**: Questions that appear based on previous answers
- **Validation Rules**: Required fields, numeric ranges, max length
- **Form Runtime**: Complete assessment taking experience

## 🛠 Technical Stack

- **Frontend**: React 18 with TypeScript
- **State Management**: Zustand + React Query
- **Database**: IndexedDB via Dexie
- **API Simulation**: MSW (Mock Service Worker)
- **Styling**: Tailwind CSS
- **Components**: Headless UI + Custom Components
- **Drag & Drop**: React Beautiful DND
- **Virtualization**: React Window
- **Form Handling**: React Hook Form + Yup validation
- **Routing**: React Router v6

## 🏗 Architecture

### File Organization
```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Input, Modal, etc.)
│   ├── jobs/           # Job-related components
│   ├── candidates/     # Candidate management components
│   └── assessments/    # Assessment builder and runtime
├── hooks/              # React Query hooks for API calls
├── lib/                # Core utilities
│   ├── db.ts          # Dexie database configuration
│   ├── api-mock.ts    # MSW API handlers
│   └── seed-data.ts   # Database seeding
├── types/              # TypeScript type definitions
└── App.tsx            # Main application component
```

### State Management Strategy
- **React Query**: Server state caching, synchronization, and error handling
- **Local State**: Component-level state with React hooks
- **Optimistic Updates**: Immediate UI feedback with rollback on failure

### Data Persistence
- **IndexedDB**: All data persisted locally via Dexie
- **Seed Data**: 25 jobs, 1000 candidates, 3+ assessments
- **State Restoration**: Application state restored on refresh

## 🎯 Key Features Implemented

### Realistic UX
- **Latency Simulation**: 200-1200ms response times
- **Error Simulation**: 5-10% failure rate on write operations
- **Loading States**: Comprehensive loading indicators
- **Error Handling**: Graceful error recovery with user feedback
- **Toast Notifications**: Success/error feedback

### Performance Optimizations
- **Virtualized Lists**: Handles 1000+ items smoothly
- **Debounced Search**: Reduces API calls during typing
- **Optimistic Updates**: Immediate UI feedback
- **React Query Caching**: Intelligent cache management

### Accessibility & Mobile
- **Responsive Design**: Works on all screen sizes
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: Proper ARIA labels
- **Focus Management**: Logical tab order

## 🚦 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

The application automatically seeds the database on first run and starts MSW for API simulation.

## 📊 Seed Data

- **Jobs**: 25 jobs (mix of active/archived) with realistic titles and tags
- **Candidates**: 1000 candidates with randomized names, emails, and stages
- **Assessments**: 3 complete assessments with 10+ questions each
- **HR Team**: 4 team members for @mentions functionality

## 🔄 API Endpoints Simulated

```
Jobs:
GET    /api/jobs?search=&status=&page=&pageSize=&sort=
POST   /api/jobs
PATCH  /api/jobs/:id
PATCH  /api/jobs/:id/reorder

Candidates:
GET    /api/candidates?search=&stage=&page=
PATCH  /api/candidates/:id
GET    /api/candidates/:id/timeline

Assessments:
GET    /api/assessments/:jobId
PUT    /api/assessments/:jobId
POST   /api/assessments/:jobId/submit

HR Team:
GET    /api/hr-team
```

## 🎨 Design System

- **Color Palette**: Professional blue/gray theme
- **Typography**: System fonts with proper hierarchy
- **Spacing**: Consistent 8px grid system
- **Components**: Reusable design system components
- **States**: Hover, focus, disabled, loading states
- **Responsive**: Mobile-first responsive design

## 🚀 Production Readiness

### Code Quality
- **TypeScript**: Full type safety
- **ESLint**: Code linting and standards
- **Error Boundaries**: Graceful error handling
- **Loading States**: Comprehensive loading UX
- **Form Validation**: Client-side validation with error messages

### Performance
- **Bundle Optimization**: Code splitting and tree shaking
- **Lazy Loading**: Route-based code splitting potential
- **Virtualization**: Efficient large list rendering
- **Caching**: Intelligent API response caching

### Scalability
- **Modular Architecture**: Easy to extend and maintain
- **Type Safety**: Prevents runtime errors
- **Component Reusability**: DRY principles throughout
- **Separation of Concerns**: Clear architectural boundaries

## 🔮 Future Improvements

- **Real-time Updates**: WebSocket integration for live updates
- **Advanced Filtering**: More granular search and filter options
- **Bulk Operations**: Multi-select for batch operations
- **Assessment Analytics**: Candidate response analytics
- **Email Integration**: Automated candidate communication
- **Report Generation**: Export capabilities for data analysis
- **Role-based Permissions**: Different access levels for HR team
- **Audit Trail**: Complete history tracking for compliance

This application demonstrates production-level React development with modern patterns, excellent UX, and scalable architecture.