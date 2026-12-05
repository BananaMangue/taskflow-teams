import { useCallback, useEffect, useState } from 'react';
import { isAbortError } from '../api/http';
import { fetchTasks } from '../api/tasksApi';
import type { TaskFilters } from '../api/tasksApi';
import type { Task } from '../api/types';
import { fetchTask } from '../api/tasksApi';
import { useAsync } from './useAsync';
interface UseTasksResult {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  reload: () => void;
}

interface FetchResult {
  key: string; // identifies the request that produced this result
  tasks: Task[];
  error: string | null;
}
export function useTask(taskId: number) {
  const load = useCallback((signal: AbortSignal) => fetchTask(taskId, signal), [taskId]);
  return useAsync(load);
}
export function useTasks(projectId: number, filters: TaskFilters = {}): UseTasksResult {
  const { q, status } = filters;
  const [result, setResult] = useState<FetchResult | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const requestKey = `${projectId}|${q ?? ''}|${status ?? ''}|${reloadKey}`;

  useEffect(() => {
    const controller = new AbortController();

    fetchTasks(projectId, { q, status }, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setResult({ key: requestKey, tasks: data, error: null });
        }
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) return;
        setResult({
          key: requestKey,
          tasks: [],
          error: err instanceof Error ? err.message : 'Erreur inconnue',
        });
      });

    return () => controller.abort();
  }, [projectId, q, status, requestKey]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  // Derived values: loading means "the stored result is not for the current request"
  const isCurrent = result !== null && result.key === requestKey;

  return {
    tasks: result?.tasks ?? [],
    isLoading: !isCurrent,
    error: isCurrent ? result.error : null,
    reload,
  };
}