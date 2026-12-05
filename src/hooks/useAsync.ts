import { useCallback, useEffect, useState } from 'react';
import { isAbortError } from '../api/http';

export type Loader<T> = (signal: AbortSignal) => Promise<T>;

interface Settled<T> {
  load: Loader<T>; // which request produced this result
  reloadKey: number;
  data: T | null;
  error: Error | null;
}

interface UseAsyncResult<T> {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
  reload: () => void;
}

// `load` must be stable (wrap it in useCallback): a new function means a new request.
export function useAsync<T>(load: Loader<T>): UseAsyncResult<T> {
  const [settled, setSettled] = useState<Settled<T> | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    load(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setSettled({ load, reloadKey, data, error: null });
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) return;
        setSettled({
          load,
          reloadKey,
          data: null,
          error: err instanceof Error ? err : new Error('Erreur inconnue'),
        });
      });

    return () => controller.abort();
  }, [load, reloadKey]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);

  const isCurrent = settled !== null && settled.load === load && settled.reloadKey === reloadKey;

  return {
    data: isCurrent ? settled.data : null,
    isLoading: !isCurrent,
    error: isCurrent ? settled.error : null,
    reload,
  };
}