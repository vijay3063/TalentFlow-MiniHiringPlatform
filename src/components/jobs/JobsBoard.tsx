import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { PlusIcon } from '@heroicons/react/24/outline';
import { useJobs, useReorderJob } from '../../hooks/useJobs';
import { Job } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { JobModal } from './JobModal';
import { toast } from 'react-hot-toast';
import { checkApiHealth, checkMSWStatus, debugApiEndpoints } from '../../utils/api-health';

export function JobsBoard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  const jobsPerPage = 12;

  // Fetch all jobs without pagination
  const { data: allJobsData, isLoading, error } = useJobs({
    search: searchTerm,
    status: statusFilter,
    pageSize: 1000, // Get all jobs
    sort: 'order'
  });


  const reorderMutation = useReorderJob();

  // Reset page when search or filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter]);

  // Client-side pagination logic
  const allJobs = allJobsData?.data || [];
  const totalPages = Math.ceil(allJobs.length / jobsPerPage);
  const startIndex = (currentPage - 1) * jobsPerPage;
  const endIndex = startIndex + jobsPerPage;
  const currentJobs = allJobs.slice(startIndex, endIndex);

  // Debug API status on component mount
  useEffect(() => {
    const debugApi = async () => {
      console.log('🔍 JobsBoard: Debugging API status...');
      await checkApiHealth();
      checkMSWStatus();
      await debugApiEndpoints();
    };
    
    debugApi();
  }, []);

  const handleDragEnd = async (result: any) => {
    if (!result.destination || !allJobsData) return;

    const { source, destination, draggableId } = result;
    
    if (source.index === destination.index) return;

    // Calculate actual indices in the full jobs array
    const actualSourceIndex = startIndex + source.index;
    const actualDestinationIndex = startIndex + destination.index;

    // Optimistic update on the full jobs array
    const jobs = [...allJobs];
    const [movedJob] = jobs.splice(actualSourceIndex, 1);
    jobs.splice(actualDestinationIndex, 0, movedJob);

    try {
      await reorderMutation.mutateAsync({
        id: draggableId,
        newOrder: actualDestinationIndex
      });
    } catch (error) {
      toast.error('Failed to reorder job. Please try again.');
    }
  };

  const handleEdit = (job: Job) => {
    setEditingJob(job);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingJob(null);
  };

  if (isLoading) {
    console.log('🔄 JobsBoard: Loading state');
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
        <p className="ml-4 text-gray-600 dark:text-gray-400">Loading jobs...</p>
      </div>
    );
  }

  if (error) {
    console.log('❌ JobsBoard: Error state', error);
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <div className="mb-4">
            <svg className="mx-auto h-12 w-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
            Unable to load jobs
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            There was a problem loading the jobs. This might be a temporary issue.
          </p>
          <p className="text-xs text-red-500 mb-4">
            Error: {(error as any)?.message || 'Unknown error'}
          </p>
          <Button 
            onClick={() => window.location.reload()} 
            variant="primary"
            className="mr-2"
          >
            Retry
          </Button>
          <Button 
            onClick={() => window.location.href = '/'} 
            variant="secondary"
          >
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  console.log('✅ JobsBoard: Rendering with data', { allJobs: allJobs.length, currentJobs: currentJobs.length, totalPages });
  
  return (
    <div className="space-y-4 sm:space-y-6 bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-4 sm:space-y-0">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">Jobs Board</h1>
        <Button onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto">
          <PlusIcon className="h-5 w-5 mr-2" />
          Create Job
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
        <div className="flex-1">
          <Input
            placeholder="Search jobs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:max-w-sm"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="w-full sm:w-auto px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
        >
          <option value="">All Statuses</option>
          <option value="active">Active</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {/* Jobs Grid */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="jobs-grid">
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
            >
              {currentJobs.map((job, index) => (
                <Draggable key={job.id} draggableId={job.id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      className={`bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-200 cursor-move group ${
                        snapshot.isDragging ? 'shadow-xl ring-2 ring-blue-500 scale-105' : ''
                      }`}
                    >
                      {/* Job Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1 min-w-0">
                          <h3
                            className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors cursor-pointer"
                            onClick={() => handleEdit(job)}
                          >
                            {job.title}
                          </h3>
                        </div>
                        <Badge
                          variant={job.status === 'active' ? 'success' : 'default'}
                          className="text-xs flex-shrink-0 ml-2"
                        >
                          {job.status}
                        </Badge>
                      </div>

                      {/* Job Tags */}
                      <div className="flex flex-wrap gap-1 sm:gap-2 mb-4">
                        {job.tags.slice(0, 3).map((tag) => (
                          <Badge key={tag} variant="info" size="sm">
                            {tag}
                          </Badge>
                        ))}
                        {job.tags.length > 3 && (
                          <Badge variant="default" size="sm">
                            +{job.tags.length - 3}
                          </Badge>
                        )}
                      </div>

                      {/* Job Footer */}
                      <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(job.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </div>
                        <button
                          onClick={() => handleEdit(job)}
                          className="p-1.5 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-200"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-8">
          {/* Previous Button */}
          <button
            disabled={currentPage <= 1}
            onClick={() => {
              if (currentPage > 1) {
                setCurrentPage(currentPage - 1);
              }
            }}
            className="flex items-center justify-center w-8 h-8 rounded-md border border-gray-300 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Page Numbers */}
          <div className="flex space-x-1">
            {(() => {
              const maxVisiblePages = 5;
              
              let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
              let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
              
              // Adjust start page if we're near the end
              if (endPage - startPage + 1 < maxVisiblePages) {
                startPage = Math.max(1, endPage - maxVisiblePages + 1);
              }
              
              const pages = [];
              for (let i = startPage; i <= endPage; i++) {
                pages.push(i);
              }
              
              return pages.map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => {
                    setCurrentPage(pageNum);
                  }}
                  className={`flex items-center justify-center w-8 h-8 rounded-md text-sm font-medium transition-colors ${
                    currentPage === pageNum
                      ? 'bg-blue-100 text-blue-700 border border-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:border-blue-700'
                      : 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                  }`}
                >
                  {pageNum}
                </button>
              ));
            })()}
          </div>

          {/* Next Button */}
          <button
            disabled={currentPage >= totalPages}
            onClick={() => {
              if (currentPage < totalPages) {
                setCurrentPage(currentPage + 1);
              }
            }}
            className="flex items-center justify-center w-8 h-8 rounded-md border border-gray-300 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}

      {/* Jobs Count Info */}
      {allJobs.length > 0 && (
        <div className="text-center text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-4 px-2">
          Showing {startIndex + 1} to {Math.min(endIndex, allJobs.length)} of {allJobs.length} jobs
        </div>
      )}

      {/* Job Modal */}
      <JobModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        job={editingJob}
      />
    </div>
  );
}