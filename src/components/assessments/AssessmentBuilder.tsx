import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline';
import { useAssessment, useSaveAssessment } from '../../hooks/useAssessments';
import { Assessment, AssessmentSection, Question, QuestionType } from '../../types';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { LoadingSpinner } from '../ui/LoadingSpinner';
import { toast } from 'react-hot-toast';
import { v4 as uuidv4 } from 'uuid';

const questionTypes: { value: QuestionType; label: string }[] = [
  { value: 'single-choice', label: 'Single Choice' },
  { value: 'multi-choice', label: 'Multiple Choice' },
  { value: 'short-text', label: 'Short Text' },
  { value: 'long-text', label: 'Long Text' },
  { value: 'numeric', label: 'Numeric' },
  { value: 'file-upload', label: 'File Upload' },
];

export function AssessmentBuilder() {
  const { jobId } = useParams<{ jobId: string }>();
  const { data: assessment, isLoading } = useAssessment(jobId!);
  const saveMutation = useSaveAssessment();

  const [localAssessment, setLocalAssessment] = useState<Assessment | null>(null);

  React.useEffect(() => {
    if (assessment) {
      setLocalAssessment(assessment);
    } else {
      setLocalAssessment({
        id: uuidv4(),
        jobId: jobId!,
        title: 'New Assessment',
        sections: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    }
  }, [assessment, jobId]);

  const handleSave = async () => {
    if (!localAssessment) return;

    try {
      await saveMutation.mutateAsync({
        jobId: jobId!,
        assessment: localAssessment
      });
      toast.success('Assessment saved successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to save assessment');
    }
  };

  const addSection = () => {
    if (!localAssessment) return;

    const newSection: AssessmentSection = {
      id: uuidv4(),
      title: 'New Section',
      questions: []
    };

    setLocalAssessment({
      ...localAssessment,
      sections: [...localAssessment.sections, newSection]
    });
  };

  const updateSection = (sectionId: string, updates: Partial<AssessmentSection>) => {
    if (!localAssessment) return;

    setLocalAssessment({
      ...localAssessment,
      sections: localAssessment.sections.map(section =>
        section.id === sectionId ? { ...section, ...updates } : section
      )
    });
  };

  const deleteSection = (sectionId: string) => {
    if (!localAssessment) return;

    setLocalAssessment({
      ...localAssessment,
      sections: localAssessment.sections.filter(section => section.id !== sectionId)
    });
  };

  const addQuestion = (sectionId: string) => {
    const newQuestion: Question = {
      id: uuidv4(),
      type: 'short-text',
      title: 'New Question',
      required: false,
    };

    updateSection(sectionId, {
      questions: [...(localAssessment?.sections.find(s => s.id === sectionId)?.questions || []), newQuestion]
    });
  };

  const updateQuestion = (sectionId: string, questionId: string, updates: Partial<Question>) => {
    if (!localAssessment) return;

    const section = localAssessment.sections.find(s => s.id === sectionId);
    if (!section) return;

    updateSection(sectionId, {
      questions: section.questions.map(question =>
        question.id === questionId ? { ...question, ...updates } : question
      )
    });
  };

  const deleteQuestion = (sectionId: string, questionId: string) => {
    if (!localAssessment) return;

    const section = localAssessment.sections.find(s => s.id === sectionId);
    if (!section) return;

    updateSection(sectionId, {
      questions: section.questions.filter(question => question.id !== questionId)
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!localAssessment) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 p-3 sm:p-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-3 sm:space-y-0">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100">Assessment Builder</h1>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">Job ID: {jobId}</p>
        </div>
        <Button onClick={handleSave} loading={saveMutation.isLoading} className="w-full sm:w-auto">
          Save Assessment
        </Button>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-3 sm:p-6">
        <Input
          label="Assessment Title"
          value={localAssessment.title}
          onChange={(e) => setLocalAssessment({
            ...localAssessment,
            title: e.target.value
          })}
          className="mb-4 sm:mb-6"
        />

        <div className="space-y-4 sm:space-y-6">
          {localAssessment.sections.map((section) => (
            <div key={section.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 sm:p-4">
              {/* Section Header */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-3 sm:mb-4 space-y-2 sm:space-y-0">
                <Input
                  value={section.title}
                  onChange={(e) => updateSection(section.id, { title: e.target.value })}
                  className="flex-1 sm:mr-4"
                />
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteSection(section.id)}
                  className="w-full sm:w-auto"
                >
                  <TrashIcon className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {section.questions.map((question) => (
                  <div key={question.id} className="bg-gray-50 dark:bg-gray-700 p-3 sm:p-4 rounded-lg">
                    <div className="flex flex-col space-y-3">
                      {/* Question Title and Type */}
                      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
                        <Input
                          placeholder="Question title"
                          value={question.title}
                          onChange={(e) => updateQuestion(section.id, question.id, { title: e.target.value })}
                          className="flex-1"
                        />
                        <select
                          value={question.type}
                          onChange={(e) => updateQuestion(section.id, question.id, { type: e.target.value as QuestionType })}
                          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-sm"
                        >
                          {questionTypes.map(type => (
                            <option key={type.value} value={type.value}>
                              {type.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Options for choice questions */}
                      {(question.type === 'single-choice' || question.type === 'multi-choice') && (
                        <Input
                          placeholder="Options (comma separated)"
                          value={question.options?.join(', ') || ''}
                          onChange={(e) => updateQuestion(section.id, question.id, {
                            options: e.target.value.split(',').map(opt => opt.trim()).filter(Boolean)
                          })}
                        />
                      )}

                      {/* Required checkbox and Delete button */}
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-2 sm:space-y-0">
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            checked={question.required}
                            onChange={(e) => updateQuestion(section.id, question.id, { required: e.target.checked })}
                            className="mr-2"
                          />
                          <label className="text-sm text-gray-700 dark:text-gray-300">Required</label>
                        </div>

                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => deleteQuestion(section.id, question.id)}
                          className="w-full sm:w-auto"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}

                <Button
                  variant="ghost"
                  onClick={() => addQuestion(section.id)}
                  className="w-full"
                >
                  <PlusIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                  Add Question
                </Button>
              </div>
            </div>
          ))}

          <Button variant="secondary" onClick={addSection} className="w-full">
            <PlusIcon className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
            Add Section
          </Button>
        </div>
      </div>
    </div>
  );
}