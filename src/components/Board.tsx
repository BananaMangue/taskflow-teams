import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { createTask, deleteTask, updateTaskStatus } from '../api/tasksApi';
import type { TaskDraft, TaskStatus } from '../api/types';
import { STATUSES, STATUS_LABELS, isTaskStatus } from '../data/labels';
import { useDebounce } from '../hooks/useDebounce';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useTasks } from '../hooks/useTask';
import { Column } from './Column';
import { ErrorMessage } from './ErrorMessage';
import { SearchBar } from './SearchBar';
import { StatusFilter } from './StatusFilter';
import { TaskCard } from './TaskCard';
import { TaskForm } from './TaskForm';
import { TaskStats } from './TaskStats';

interface BoardProps {
  projectId: number;
  canDelete: boolean;
}

export function Board({ projectId, canDelete }: BoardProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [actionError, setActionError] = useState<string | null>(null);

  // Filters live in the URL: it is the single source of truth
  const query = searchParams.get('q') ?? '';
  const rawStatus = searchParams.get('status') ?? '';
  const statusFilter = isTaskStatus(rawStatus) ? rawStatus : undefined;

  const debouncedQuery = useDebounce(query.trim(), 300);
  const { tasks, isLoading, error, reload } = useTasks(projectId, {
    q: debouncedQuery,
    status: statusFilter,
  });

  useDocumentTitle(`TaskFlow Teams (${tasks.length})`);

  function updateParam(key: 'q' | 'status', value: string) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value === '') next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: key === 'q' },
    );
  }

  async function runAction(action: () => Promise<unknown>) {
    setActionError(null);
    try {
      await action();
      reload();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Action impossible.');
    }
  }

  function handleCreateTask(draft: TaskDraft) {
    void runAction(() =>
      createTask({
        ...draft,
        projectId,
        status: 'TODO',
        assigneeId: null,
        createdAt: new Date().toISOString(),
      }),
    );
  }

  function handleStatusChange(id: number, status: TaskStatus) {
    void runAction(() => updateTaskStatus(id, status));
  }

  function handleDeleteTask(id: number) {
    void runAction(() => deleteTask(id));
  }

  const visibleStatuses = statusFilter ? [statusFilter] : STATUSES;
  const gridClass = statusFilter ? 'md:grid-cols-1' : 'md:grid-cols-3';

  return (
    <div className="flex flex-col gap-6">
      <TaskStats tasks={tasks} />
      <TaskForm onCreate={handleCreateTask} />
      <div className="flex flex-col gap-3">
        <SearchBar value={query} onSearchChange={(value) => updateParam('q', value)} />
        <StatusFilter value={statusFilter} onStatusChange={(s) => updateParam('status', s ?? '')} />
      </div>

      {actionError && (
        <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-700">
          {actionError}
        </p>
      )}

      {error && <ErrorMessage message={error} onRetry={reload} />}
      {!error && isLoading && <p className="text-sm text-slate-500">Chargement des tâches…</p>}
      {!error && !isLoading && (
        <div className={`grid gap-4 ${gridClass}`}>
          {visibleStatuses.map((status) => {
            const columnTasks = tasks.filter((t) => t.status === status);
            return (
              <Column key={status} title={STATUS_LABELS[status]} count={columnTasks.length}>
                {columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    canDelete={canDelete}
                    onStatusChange={handleStatusChange}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </Column>
            );
          })}
        </div>
      )}
    </div>
  );
}