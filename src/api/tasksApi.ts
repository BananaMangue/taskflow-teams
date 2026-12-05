import { http } from './http';
import type { NewTask, Task, TaskStatus } from './types';

export interface TaskFilters {
  q?: string;
  status?: TaskStatus;
}

export function fetchTasks(
  projectId: number,
  filters: TaskFilters = {},
  signal?: AbortSignal,
): Promise<Task[]> {
  const params = new URLSearchParams({
    projectId: String(projectId),
    _sort: 'createdAt',
    _order: 'desc',
  });
  if (filters.status) params.set('status', filters.status);
  if (filters.q) params.set('q', filters.q);
  return http<Task[]>(`/tasks?${params.toString()}`, { signal });
}

export function createTask(task: NewTask): Promise<Task> {
  return http<Task>('/tasks', { method: 'POST', body: task });
}

export function updateTaskStatus(id: number, status: TaskStatus): Promise<Task> {
  return http<Task>(`/tasks/${id}`, { method: 'PATCH', body: { status } });
}

export async function deleteTask(id: number): Promise<void> {
  await http<unknown>(`/tasks/${id}`, { method: 'DELETE' });
}

export function fetchTask(id: number, signal?: AbortSignal): Promise<Task> {
  return http<Task>(`/tasks/${id}`, { signal });
}