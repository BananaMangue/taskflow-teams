export type TaskStatus = 'TODO' | 'DOING' | 'DONE';
export type NewTask = Omit<Task, 'id'>;
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';
export type TaskDraft = Pick<Task, 'title' | 'description' | 'priority' | 'dueDate'>;
export interface Task {
  id: number;
  projectId: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  assigneeId: number | null;
  dueDate: string | null; // "2026-11-15"
  createdAt: string; // ISO 8601
}