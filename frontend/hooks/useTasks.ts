'use client';

import { useQuery } from '@tanstack/react-query';
import { taskAPI } from '@/lib/api/tasks';

export function useTasks() {
  return useQuery({
    queryKey: ['tasks'],
    queryFn: taskAPI.list,
  });
}
