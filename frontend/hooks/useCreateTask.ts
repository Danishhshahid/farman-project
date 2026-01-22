'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { taskAPI } from '@/lib/api/tasks';
import type { Task, TaskCreate } from '@/lib/api/types';

export function useCreateTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: TaskCreate) => taskAPI.create(data),
    onMutate: async (newTask) => {
      await queryClient.cancelQueries({ queryKey: ['tasks'] });
      const previousTasks = queryClient.getQueryData<Task[]>(['tasks']);

      const tempTask: Task = {
        id: `temp-${Date.now()}`,
        user_id: 'temp',
        title: newTask.title,
        description: newTask.description || null,
        is_completed: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      queryClient.setQueryData<Task[]>(['tasks'], (old) => [
        tempTask,
        ...(old || []),
      ]);

      return { previousTasks };
    },
    onError: (err, newTask, context) => {
      queryClient.setQueryData(['tasks'], context?.previousTasks);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
    },
  });
}
