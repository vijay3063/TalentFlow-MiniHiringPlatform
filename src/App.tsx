import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';

import { Layout } from './components/Layout';
import { JobsBoard } from './components/jobs/JobsBoard';
import { CandidatesList } from './components/candidates/CandidatesList';
import { CandidatesKanban } from './components/candidates/CandidatesKanban';
import { CandidateProfile } from './components/candidates/CandidateProfile';
import { AssessmentsList } from './components/assessments/AssessmentsList';
import { AssessmentBuilder } from './components/assessments/AssessmentBuilder';
import { ThemeProvider } from './contexts/ThemeContext';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { useAppLoading } from './hooks/useAppLoading';

import { handleDatabaseMigration } from './lib/seed-data';
import { worker } from './lib/api-mock';
import Home from './components/ui/Home';
import Footer from './components/ui/Footer';

// Start MSW worker and seed database
if (import.meta.env.DEV) {
  worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: {
      url: import.meta.env.BASE_URL + 'mockServiceWorker.js',
    },
  }).then(() => {
    // Handle database migration and seeding after MSW is ready
    handleDatabaseMigration().catch(console.error);
  });
} else {
  // In production, handle migration immediately
  // MSW is not available in production, so we rely on local storage/IndexedDB
  handleDatabaseMigration().catch(console.error);
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

function AppContent() {
  const { isLoading } = useAppLoading();

  return (
    <Router>
      <LoadingScreen isVisible={isLoading} />
      <div className="App">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            {/* <Route index element={<JobsBoard />} /> */}
            <Route path="jobs" element={
              <ErrorBoundary>
                <JobsBoard />
              </ErrorBoundary>
            } />
            <Route path="candidates" element={
              <ErrorBoundary>
                <CandidatesList />
              </ErrorBoundary>
            } />
            <Route path="candidates/kanban" element={
              <ErrorBoundary>
                <CandidatesKanban />
              </ErrorBoundary>
            } />
            <Route path="candidates/:id" element={
              <ErrorBoundary>
                <CandidateProfile />
              </ErrorBoundary>
            } />
            <Route path="assessments" element={
              <ErrorBoundary>
                <AssessmentsList />
              </ErrorBoundary>
            } />
            <Route path="assessments/builder/:jobId" element={
              <ErrorBoundary>
                <AssessmentBuilder />
              </ErrorBoundary>
            } />
          </Route>
        </Routes>
        <Toaster 
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'var(--toast-bg, #363636)',
              color: 'var(--toast-color, #fff)',
            },
          }}
        />
      </div>
    </Router>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <AppContent />
        </QueryClientProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;