import { useParams } from 'react-router-dom';
import { UserIcon, ClockIcon } from '@heroicons/react/24/outline';
import { useCandidateTimeline } from '../../hooks/useCandidates';
import { Badge } from '../ui/Badge';
import { LoadingSpinner } from '../ui/LoadingSpinner';

export function CandidateProfile() {
  const { id } = useParams<{ id: string }>();
  const { data: timeline, isLoading } = useCandidateTimeline(id!);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center space-x-4">
          <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center">
            <UserIcon className="h-10 w-10 text-gray-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">John Doe</h1>
            <p className="text-gray-500">john.doe@email.com</p>
            <Badge variant="info" className="mt-2">Screen</Badge>
          </div>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Timeline</h2>
        <div className="flow-root">
          <ul className="-mb-8">
            {timeline?.map((event: any, eventIdx: number) => (
              <li key={event.id}>
                <div className="relative pb-8">
                  {eventIdx !== timeline.length - 1 ? (
                    <span
                      className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                      aria-hidden="true"
                    />
                  ) : null}
                  <div className="relative flex space-x-3">
                    <div>
                      <span className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center ring-8 ring-white">
                        <ClockIcon className="h-5 w-5 text-white" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                      <div>
                        <p className="text-sm text-gray-500">{event.event}</p>
                        <p className="text-xs text-gray-400">by {event.author}</p>
                      </div>
                      <div className="whitespace-nowrap text-right text-sm text-gray-500">
                        {new Date(event.timestamp).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}