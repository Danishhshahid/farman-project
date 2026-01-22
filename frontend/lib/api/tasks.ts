import { apiClient } from './client';
import type { Task, TaskCreate, TaskUpdate } from './types';

export const taskAPI = {
  async list(): Promise<Task[]> {
    return apiClient.request<Task[]>('/tasks', {
      method: 'GET',
    });
  },

  async create(data: TaskCreate): Promise<Task> {
    return apiClient.request<Task>('/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async update(id: string, data: TaskUpdate): Promise<Task> {
    return apiClient.request<Task>(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  async toggleComplete(id: string): Promise<Task> {
    return apiClient.request<Task>(`/tasks/${id}/complete`, {
      method: 'PATCH',
    });
  },

  async delete(id: string): Promise<{ message: string }> {
    return apiClient.request<{ message: string }>(`/tasks/${id}`, {
      method: 'DELETE',
    });
  },
};
