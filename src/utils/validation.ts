import type { Priority } from '../api/types';
import { todayISO } from './tasks';

export interface TaskFormValues {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string; // '' means no due date
}

export interface TaskFormErrors {
  title?: string;
  dueDate?: string;
}

export const MIN_TITLE_LENGTH = 3;

export function validateTaskForm(
  values: TaskFormValues,
  today: string = todayISO(),
): TaskFormErrors {
  const errors: TaskFormErrors = {};
  if (values.title.trim().length < MIN_TITLE_LENGTH) {
    errors.title = `Le titre doit contenir au moins ${MIN_TITLE_LENGTH} caractères.`;
  }
  if (values.dueDate !== '' && values.dueDate < today) {
    errors.dueDate = "L'échéance ne peut pas être dans le passé.";
  }
  return errors;
}