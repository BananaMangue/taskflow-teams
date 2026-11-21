import type { Task } from '../api/types';

export function isOverdue(task: Task, today: string = new Date().toISOString().slice(0, 10)): boolean {
  return task.dueDate !== null && task.status !== 'DONE' && task.dueDate < today;
}