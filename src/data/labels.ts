import type { Priority, Role, TaskStatus } from '../api/types';

export const STATUSES: TaskStatus[] = ['TODO', 'DOING', 'DONE'];

export const STATUS_LABELS: Record<TaskStatus, string> = {
  TODO: 'À faire',
  DOING: 'En cours',
  DONE: 'Terminé',
};

export const PRIORITIES: Priority[] = ['LOW', 'MEDIUM', 'HIGH'];

export const PRIORITY_LABELS: Record<Priority, string> = {
  LOW: 'Basse',
  MEDIUM: 'Moyenne',
  HIGH: 'Haute',
};

export function isTaskStatus(value: string): value is TaskStatus {
  return STATUSES.some((s) => s === value);
}

export function isPriority(value: string): value is Priority {
  return PRIORITIES.some((p) => p === value);
}

export const ROLE_LABELS: Record<Role, string> = {
  OWNER: 'Propriétaire',
  MEMBER: 'Membre',
};