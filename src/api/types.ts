export type TaskStatus = 'TODO' | 'DOING' | 'DONE';
export type NewTask = Omit<Task, 'id'>;
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH';
export type Role = 'OWNER' | 'MEMBER';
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

export interface Project {
  id: number;
  name: string;
  description: string;
  ownerId: number;
}

export interface Membership {
  id: number;
  projectId: number;
  userId: number;
  role: Role;
}

export interface MembershipWithProject extends Membership {
  project: Project;
}

export interface PublicUser {
  id: number;
  name: string;
  email: string;
}

export interface TaskComment {
  id: number;
  taskId: number;
  userId: number;
  body: string;
  createdAt: string;
}

export interface CommentWithUser extends TaskComment {
  user: PublicUser;
}

export interface AuthResponse {
  accessToken: string;
  user: PublicUser;
}