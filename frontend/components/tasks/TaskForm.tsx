'use client';

import { useState, FormEvent } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import type { TaskCreate, Task } from '@/lib/api/types';

interface TaskFormProps {
  initialData?: Task;
  onSubmit: (data: TaskCreate) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function TaskForm({ initialData, onSubmit, onCancel, isLoading }: TaskFormProps) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    if (title.length > 200) {
      setError('Title must be 200 characters or less');
      return;
    }

    if (description.length > 1000) {
      setError('Description must be 1000 characters or less');
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim() || undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task title..."
        maxLength={200}
        required
        error={error}
        disabled={isLoading}
      />

      <div>
        <label className="block text-sm font-medium text-gray-400 mb-1.5 ml-1">
          Description (optional)
        </label>
        <div className="relative group">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description..."
            maxLength={1000}
            rows={4}
            disabled={isLoading}
            className="w-full px-4 py-3 bg-gray-900/50 border border-gray-800 rounded-xl text-gray-100 placeholder:text-gray-500 transition-all duration-300 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 focus:bg-gray-900/80 hover:border-gray-700 resize-none"
          />
        </div>
        <p className="mt-1.5 text-xs text-gray-500 ml-1">
          {description.length}/1000 characters
        </p>
      </div>

      <div className="flex gap-3 justify-end">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button type="submit" isLoading={isLoading}>
          {initialData ? 'Update Task' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
}
