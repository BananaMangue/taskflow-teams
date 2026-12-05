import { useCallback } from 'react';
import { fetchComments } from '../api/commentsApi';
import { useAsync } from './useAsync';

export function useComments(taskId: number) {
  const load = useCallback((signal: AbortSignal) => fetchComments(taskId, signal), [taskId]);
  return useAsync(load);
}