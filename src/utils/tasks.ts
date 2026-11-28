import type { Task } from '../api/types';

export interface TaskStatsData {
  total: number;
  done: number;
  progress: number; // percentage, 0 to 100
  overdue: number;
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function isOverdue(task: Task, today: string = todayISO()): boolean {
  return task.dueDate !== null && task.status !== 'DONE' && task.dueDate < today;
}

export function filterByTitle(tasks: Task[], query: string): Task[] {
  const q = query.trim().toLowerCase();
  if (q === '') return tasks;
  return tasks.filter((t) => t.title.toLowerCase().includes(q));
}

export function computeStats(tasks: Task[], today: string = todayISO()): TaskStatsData {
  const total = tasks.length;
  const done = tasks.filter((t) => t.status === 'DONE').length;
  const overdue = tasks.filter((t) => isOverdue(t, today)).length;
  const progress = total === 0 ? 0 : Math.round((done / total) * 100);
  return { total, done, progress, overdue };
}

export function nextTaskId(tasks: Task[]): number {
  return tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
}