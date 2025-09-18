import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useCreateJob, useUpdateJob } from '../../hooks/useJobs';
import { Job } from '../../types';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { toast } from 'react-hot-toast';

interface JobModalProps {
  isOpen: boolean;
  onClose: () => void;
  job?: Job | null;
}

const schema = yup.object({
  title: yup.string().required('Title is required'),
  slug: yup.string().required('Slug is required').matches(
    /^[a-z0-9-]+$/,
    'Slug must contain only lowercase letters, numbers, and hyphens'
  ),
  status: yup.string().oneOf(['active', 'archived']).required(),
  tags: yup.string().default('')
});

type FormData = {
  title: string;
  slug: string;
  status: 'active' | 'archived';
  tags: string;
};

export function JobModal({ isOpen, onClose, job }: JobModalProps) {
  const createMutation = useCreateJob();
  const updateMutation = useUpdateJob();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors }
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      title: job?.title || '',
      slug: job?.slug || '',
      status: job?.status || 'active',
      tags: job?.tags.join(', ') || ''
    }
  });

  const title = watch('title');

  // Auto-generate slug from title
  React.useEffect(() => {
    if (title && !job) {
      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '-');
      setValue('slug', slug);
    }
  }, [title, setValue, job]);

  // Reset form when job changes
  React.useEffect(() => {
    if (isOpen) {
      reset({
        title: job?.title || '',
        slug: job?.slug || '',
        status: job?.status || 'active',
        tags: job?.tags.join(', ') || ''
      });
    }
  }, [job, isOpen, reset]);

  const onSubmit = async (data: FormData) => {
    try {
      const jobData = {
        ...data,
        tags: data.tags.split(',').map(tag => tag.trim()).filter(Boolean)
      };

      if (job) {
        await updateMutation.mutateAsync({ id: job.id, ...jobData });
        toast.success('Job updated successfully!');
      } else {
        await createMutation.mutateAsync(jobData);
        toast.success('Job created successfully!');
      }
      onClose();
    } catch (error: any) {
      toast.error(error.message || 'Something went wrong');
    }
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={job ? 'Edit Job' : 'Create Job'}
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Job Title"
          {...register('title')}
          error={errors.title?.message}
          placeholder="e.g. Senior Frontend Developer"
        />

        <Input
          label="URL Slug"
          {...register('slug')}
          error={errors.slug?.message}
          placeholder="senior-frontend-developer"
          helperText="Used in job URL. Only lowercase letters, numbers, and hyphens allowed."
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <select
            {...register('status')}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="active">Active</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        <Input
          label="Tags"
          {...register('tags')}
          error={errors.tags?.message}
          placeholder="Remote, Senior, React, JavaScript"
          helperText="Separate multiple tags with commas"
        />

        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            type="submit" 
            loading={createMutation.isLoading || updateMutation.isLoading}
          >
            {job ? 'Update' : 'Create'} Job
          </Button>
        </div>
      </form>
    </Modal>
  );
}