import React from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { UserIcon } from '@heroicons/react/24/outline';
import { useCandidates, useUpdateCandidate } from '../../hooks/useCandidates';
import { CandidateStage, Candidate } from '../../types';
import { Badge } from '../ui/Badge';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { toast } from 'react-hot-toast';

const stages: { id: CandidateStage; label: string; color: string }[] = [
  { id: 'applied', label: 'Applied', color: 'bg-gray-100 dark:bg-gray-700' },
  { id: 'screen', label: 'Screening', color: 'bg-blue-100 dark:bg-blue-900' },
  { id: 'tech', label: 'Technical', color: 'bg-yellow-100 dark:bg-yellow-900' },
  { id: 'offer', label: 'Offer', color: 'bg-green-100 dark:bg-green-900' },
  { id: 'hired', label: 'Hired', color: 'bg-green-200 dark:bg-green-800' },
  { id: 'rejected', label: 'Rejected', color: 'bg-red-100 dark:bg-red-900' }
];

export function CandidatesKanban() {
  const { data, isLoading, error } = useCandidates({ pageSize: 200 });
  const updateMutation = useUpdateCandidate();

  const candidatesByStage = React.useMemo(() => {
    if (!data?.data) return {};
    
    return data.data.reduce((acc, candidate) => {
      const stage = candidate.stage;
      if (!acc[stage]) acc[stage] = [];
      acc[stage].push(candidate);
      return acc;
    }, {} as Record<CandidateStage, Candidate[]>);
  }, [data]);

  const handleDragEnd = async (result: any) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;
    if (source.droppableId === destination.droppableId) return;

    const candidateId = draggableId;
    const newStage = destination.droppableId as CandidateStage;

    try {
      await updateMutation.mutateAsync({
        id: candidateId,
        stage: newStage
      });
      toast.success(`Candidate moved to ${newStage}`);
    } catch (error: any) {
      toast.error('Failed to update candidate stage');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <div className="mb-4">
            <svg className="mx-auto h-12 w-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 19.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
            Unable to Load Candidates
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
    <div className="space-y-6 bg-white/50 dark:bg-black/50 backdrop-blur-sm rounded-2xl p-6">
      {/* Fallback Data Notice */}
      {error && data && (
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                Using Sample Data
              </h3>
              <div className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
                <p>We're showing sample candidates while we work on connecting to our servers.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Candidates Kanban</h1>
      
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-4">
          {stages.map((stage) => {
            const candidates = candidatesByStage[stage.id] || [];
            
            return (
              <div key={stage.id} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-gray-900 dark:text-gray-100">{stage.label}</h3>
                  <Badge variant="default" size="sm">
                    {candidates.length}
                  </Badge>
                </div>

                <Droppable droppableId={stage.id}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className={`min-h-32 space-y-2 ${
                        snapshot.isDraggingOver ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                      }`}
                    >
                      {candidates.map((candidate, index) => (
                        <Draggable
                          key={candidate.id}
                          draggableId={candidate.id}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`bg-white dark:bg-gray-700 p-3 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600 hover:shadow-md transition-shadow ${
                                snapshot.isDragging ? 'shadow-lg rotate-1' : ''
                              }`}
                            >
                              <div className="flex items-start space-x-3">
                                <div className="h-8 w-8 bg-gray-100 dark:bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                                  <UserIcon className="h-5 w-5 text-gray-600 dark:text-gray-300" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                                    {candidate.name}
                                  </p>
                                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                    {candidate.email}
                                  </p>
                                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                                    {new Date(candidate.createdAt).toLocaleDateString('en-US', {
                                      month: 'short',
                                      day: 'numeric',
                                      year: 'numeric'
                                    })}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            );
          })}
        </div>
      </DragDropContext>
    </div>
  );
}