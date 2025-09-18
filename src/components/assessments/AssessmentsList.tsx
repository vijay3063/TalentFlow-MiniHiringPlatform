import { Link } from 'react-router-dom';
import { DocumentTextIcon, PencilIcon } from '@heroicons/react/24/outline';
import { useJobs } from '../../hooks/useJobs';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { LoadingSpinner } from '../ui/LoadingSpinner';

export function AssessmentsList() {
  const { data: jobsData, isLoading, error } = useJobs({ status: 'active', pageSize: 50 });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error && !jobsData) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <div className="mb-4">
            <svg className="mx-auto h-12 w-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 19.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
            Unable to Load Assessments
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            We're having trouble connecting to our servers. This might be a temporary issue.
          </p>
          <div className="flex space-x-3 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Retry
            </button>
            <button
              onClick={() => window.location.href = '/'}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-2xl p-3 sm:p-6">
      <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">Assessments</h1>

      <div className="bg-white dark:bg-gray-800 shadow rounded-lg border border-gray-200 dark:border-gray-700">
        <div className="px-3 sm:px-6 py-3 sm:py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-base sm:text-lg font-medium text-gray-900 dark:text-gray-100">Active Jobs</h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Create or edit assessments for your active job postings</p>
        </div>

        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {jobsData?.data?.map((job) => (
            <div key={job.id} className="px-3 sm:px-6 py-3 sm:py-4">
              {/* Mobile Layout */}
              <div className="sm:hidden space-y-3">
                <div className="flex items-start space-x-3">
                  <DocumentTextIcon className="h-6 w-6 text-gray-400 dark:text-gray-500 flex-shrink-0 mt-1" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{job.title}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="success" className="text-xs">Active</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Link to={`/assessments/builder/${job.id}`}>
                    <Button size="sm" className="w-full sm:w-auto">
                      <PencilIcon className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                      <span className="text-xs sm:text-sm">Edit Assessment</span>
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Desktop Layout */}
              <div className="hidden sm:flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <DocumentTextIcon className="h-8 w-8 text-gray-400 dark:text-gray-500" />
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-gray-100">{job.title}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="success">Active</Badge>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Link to={`/assessments/builder/${job.id}`}>
                    <Button size="sm">
                      <PencilIcon className="h-4 w-4 mr-2" />
                      Edit Assessment
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {jobsData?.data.length === 0 && (
          <div className="px-3 sm:px-6 py-8 sm:py-12 text-center">
            <DocumentTextIcon className="mx-auto h-8 w-8 sm:h-12 sm:w-12 text-gray-400 dark:text-gray-500" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">No active jobs</h3>
            <p className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              Create some active jobs first to build assessments.
            </p>
            <div className="mt-4 sm:mt-6">
              <Link to="/">
                <Button className="w-full sm:w-auto">Go to Jobs Board</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}