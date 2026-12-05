import type { ReactNode } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import type { To } from 'react-router';
import { isNotFound } from '../api/http';
import { ErrorMessage } from '../components/ErrorMessage';
import { PriorityBadge } from '../components/PriorityBadge';
import { STATUS_LABELS } from '../data/labels';
import { useComments } from '../hooks/useComments';
import { useTask } from '../hooks/useTask';
import { parseId } from '../utils/ids';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('fr-FR');
}

interface PanelShellProps {
  closeTo: To;
  children: ReactNode;
}

function PanelShell({ closeTo, children }: PanelShellProps) {
  return (
    <div className="fixed inset-0 z-10 flex justify-end bg-slate-900/30">
      <Link to={closeTo} aria-label="Fermer le panneau" className="flex-1" />
      <aside className="w-full max-w-md overflow-y-auto bg-white p-6 shadow-xl">
        <Link to={closeTo} className="text-sm text-indigo-600 hover:underline">
          ✕ Fermer
        </Link>
        {children}
      </aside>
    </div>
  );
}

interface TaskDetailsProps {
  taskId: number;
  projectId: number;
}

function TaskDetails({ taskId, projectId }: TaskDetailsProps) {
  const { data: task, isLoading, error, reload } = useTask(taskId);
  const comments = useComments(taskId);

  if (isLoading) return <p className="mt-6 text-sm text-slate-500">Chargement…</p>;
  if (error) {
    if (isNotFound(error)) return <p className="mt-6 text-slate-700">Tâche introuvable.</p>;
    return (
      <div className="mt-6">
        <ErrorMessage message={error.message} onRetry={reload} />
      </div>
    );
  }
  // A task that exists but belongs to another project is treated as not found
  if (task === null || task.projectId !== projectId) {
    return <p className="mt-6 text-slate-700">Tâche introuvable.</p>;
  }

  return (
    <div className="mt-4">
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-xl font-bold text-slate-900">{task.title}</h2>
        <PriorityBadge priority={task.priority} />
      </div>
      <p className="mt-1 text-sm text-slate-500">
        {STATUS_LABELS[task.status]} · créée le {formatDate(task.createdAt)}
        {task.dueDate && ` · échéance le ${formatDate(task.dueDate)}`}
      </p>
      <p className="mt-3 text-slate-700">{task.description}</p>

      <section className="mt-6">
        <h3 className="font-semibold text-slate-900">
          Commentaires ({comments.data?.length ?? 0})
        </h3>
        {comments.isLoading && <p className="mt-2 text-sm text-slate-500">Chargement…</p>}
        {comments.error && (
          <div className="mt-2">
            <ErrorMessage message={comments.error.message} onRetry={comments.reload} />
          </div>
        )}
        {comments.data?.length === 0 && (
          <p className="mt-2 text-sm italic text-slate-500">Aucun commentaire.</p>
        )}
        <ul className="mt-2 flex flex-col gap-3">
          {comments.data?.map((c) => (
            <li key={c.id} className="rounded-lg bg-slate-50 p-3 text-sm">
              <p className="text-xs text-slate-500">
                <strong className="text-slate-800">{c.user.name}</strong> ·{' '}
                <time dateTime={c.createdAt}>{formatDate(c.createdAt)}</time>
              </p>
              <p className="mt-1 text-slate-700">{c.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function TaskDetailPanel() {
  const { projectId, taskId } = useParams();
  const { search } = useLocation();
  const closeTo: To = { pathname: '..', search }; // parent route, filters kept

  const task = parseId(taskId);
  const project = parseId(projectId);

  return (
    <PanelShell closeTo={closeTo}>
      {task === null || project === null ? (
        <p className="mt-6 text-slate-700">Tâche introuvable.</p>
      ) : (
        <TaskDetails taskId={task} projectId={project} />
      )}
    </PanelShell>
  );
}