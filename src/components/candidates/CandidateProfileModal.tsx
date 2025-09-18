import React, { useState } from 'react';
import { XMarkIcon, UserIcon, EnvelopeIcon, PhoneIcon, DocumentTextIcon, MapPinIcon, CheckIcon } from '@heroicons/react/24/outline';
import { Candidate, Job } from '../../types';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface CandidateProfileModalProps {
  candidate: Candidate;
  job?: Job;
  isOpen: boolean;
  onClose: () => void;
  onSendMessage?: (message: string) => void;
  onAddNote?: (note: string) => void;
}

const stages = ['applied', 'screen', 'tech', 'offer', 'hired', 'rejected'] as const;

export function CandidateProfileModal({ 
  candidate, 
  job, 
  isOpen, 
  onClose, 
  onSendMessage,
  onAddNote 
}: CandidateProfileModalProps) {
  const [message, setMessage] = useState('');
  const [newNote, setNewNote] = useState('');

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'applied': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'screen': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'tech': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'offer': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'hired': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getStageIndex = (stage: string) => {
    return stages.indexOf(stage as any);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const handleSendMessage = () => {
    if (message.trim() && onSendMessage) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleAddNote = () => {
    if (newNote.trim() && onAddNote) {
      onAddNote(newNote.trim());
      setNewNote('');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="4xl">
      <div className="max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <UserIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {candidate.name}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {job?.title || 'Job Position'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <XMarkIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Candidate Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Contact Information
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <EnvelopeIcon className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">{candidate.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <PhoneIcon className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700 dark:text-gray-300">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <DocumentTextIcon className="w-5 h-5 text-gray-400" />
                  <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">
                    View Resume
                  </a>
                </div>
              </div>
            </div>

            {/* Hiring Timeline */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Hiring Progress
              </h3>
              <div className="space-y-4">
                {stages.map((stage, index) => {
                  const isCompleted = index < getStageIndex(candidate.stage);
                  const isCurrent = stage === candidate.stage;
                  const isRejected = candidate.stage === 'rejected' && stage === 'rejected';
                  
                  return (
                    <div key={stage} className="flex items-center space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        isCompleted 
                          ? 'bg-green-500 text-white' 
                          : isCurrent 
                            ? isRejected 
                              ? 'bg-red-500 text-white' 
                              : 'bg-blue-500 text-white'
                            : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                      }`}>
                        {isCompleted ? (
                          <CheckIcon className="w-5 h-5" />
                        ) : isCurrent && isRejected ? (
                          <MapPinIcon className="w-5 h-5" />
                        ) : (
                          <span className="text-sm font-medium">{index + 1}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className={`flex items-center space-x-2 ${
                          isCurrent && isRejected ? 'text-red-600 dark:text-red-400' : ''
                        }`}>
                          <span className={`font-medium ${
                            isCompleted || isCurrent 
                              ? 'text-gray-900 dark:text-gray-100' 
                              : 'text-gray-500 dark:text-gray-400'
                          }`}>
                            {stage.charAt(0).toUpperCase() + stage.slice(1)}
                          </span>
                          {isCurrent && isRejected && (
                            <MapPinIcon className="w-4 h-4 text-red-500" />
                          )}
                        </div>
                        {isCurrent && (
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Current stage
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Notes Section */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Internal Notes
              </h3>
              <div className="space-y-4">
                {candidate.notes?.map((note, index) => (
                  <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {note.author}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDate(note.createdAt)}
                      </span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{note.content}</p>
                  </div>
                ))}
                <div className="flex space-x-2">
                  <Input
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Add a note..."
                    className="flex-1"
                  />
                  <Button onClick={handleAddNote} disabled={!newNote.trim()}>
                    Add
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Status & Actions */}
          <div className="space-y-6">
            {/* Status Card */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Current Status
              </h3>
              <div className="space-y-3">
                <div>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStageColor(candidate.stage)}`}>
                    {candidate.stage.charAt(0).toUpperCase() + candidate.stage.slice(1)}
                  </span>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <p>Applied: {formatDate(candidate.createdAt)}</p>
                  <p>Last Updated: {formatDate(candidate.updatedAt)}</p>
                </div>
              </div>
            </div>

            {/* Message Candidate */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Send Message
              </h3>
              <div className="space-y-3">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message to the candidate..."
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-gray-100"
                  rows={4}
                />
                <Button 
                  onClick={handleSendMessage} 
                  disabled={!message.trim()}
                  className="w-full"
                >
                  Send Message
                </Button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-2">
                <Button variant="secondary" className="w-full justify-start">
                  Schedule Interview
                </Button>
                <Button variant="secondary" className="w-full justify-start">
                  Send Assessment
                </Button>
                <Button variant="secondary" className="w-full justify-start">
                  Move to Next Stage
                </Button>
                <Button variant="secondary" className="w-full justify-start text-red-600 hover:text-red-700">
                  Reject Candidate
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
