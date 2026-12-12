import type { Task, TaskStatus } from '../api/types';
import { STATUSES, STATUS_LABELS, isTaskStatus } from '../data/labels';
import { isOverdue } from '../utils/tasks';
import { PriorityBadge } from './PriorityBadge';
import { Link, useLocation } from 'react-router';

interface TaskCardProps {
  task: Task;
  canDelete: boolean;
  onStatusChange: (id: number, status: TaskStatus) => void;
  onDelete: (id: number) => void;
}



export function TaskCard({ task, canDelete, onStatusChange, onDelete }: TaskCardProps) {
  const { search } = useLocation();
  function handleDeleteClick() {
    if (window.confirm(`Supprimer la tâche « ${task.title} » ?`)) {
      onDelete(task.id);
    }
  }

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
      <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-slate-900">
            <Link to={{ pathname: `tasks/${task.id}`, search }} className="hover:underline">
              {task.title}
            </Link>
          </h3>
          <PriorityBadge priority={task.priority} />
      </div>
      <p className="mt-1 text-sm text-slate-600">{task.description}</p>
      <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
        {task.dueDate && <span>Échéance : {task.dueDate}</span>}
        {isOverdue(task) && (
          <span className="rounded-full bg-red-600 px-2 py-0.5 font-medium text-white">
            En retard
          </span>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <select
          aria-label="Changer le statut"
          value={task.status}
          onChange={(e) => {
            const value = e.target.value;
            if (isTaskStatus(value)) onStatusChange(task.id, value);
          }}
          className="rounded border border-slate-300 bg-white px-2 py-1 text-xs"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_LABELS[s]}
            </option>
          ))}
        </select>
       {canDelete && (
        <button
          type="button"
          onClick={handleDeleteClick}
          className="text-xs font-medium text-red-600 hover:underline"
        >
          Supprimer
        </button>
      )}
      </div>
    </article>
  );
}