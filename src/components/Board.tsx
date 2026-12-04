import { useState } from 'react';
import { createTask, deleteTask, updateTaskStatus } from '../api/tasksApi';
import type { TaskDraft, TaskStatus } from '../api/types';
import { STATUSES, STATUS_LABELS } from '../data/labels';
import { useDebounce } from '../hooks/useDebounce';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useTasks } from '../hooks/useTasks';
import { Column } from './Column';
import { ErrorMessage } from './ErrorMessage';
import { SearchBar } from './SearchBar';
import { TaskCard } from './TaskCard';
import { TaskForm } from './TaskForm';
import { TaskStats } from './TaskStats';

interface BoardProps {
  projectId: number;
}

export function Board({ projectId }: BoardProps) {
  const [query, setQuery] = useState('');
  const [actionError, setActionError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(query.trim(), 300);
  const { tasks, isLoading, error, reload } = useTasks(projectId, { q: debouncedQuery });

  useDocumentTitle(`TaskFlow Teams (${tasks.length})`);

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

  return (
    <div className="flex flex-col gap-6">
      <TaskStats tasks={tasks} />
      <TaskForm onCreate={handleCreateTask} />
      <SearchBar value={query} onSearchChange={setQuery} />

      {actionError && (
        <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-700">
          {actionError}
        </p>
      )}

      {error && <ErrorMessage message={error} onRetry={reload} />}
      {!error && isLoading && <p className="text-sm text-slate-500">Chargement des tâches…</p>}
      {!error && !isLoading && (
        <div className="grid gap-4 md:grid-cols-3">
          {STATUSES.map((status) => {
            const columnTasks = tasks.filter((t) => t.status === status);
            return (
              <Column key={status} title={STATUS_LABELS[status]} count={columnTasks.length}>
                {columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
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