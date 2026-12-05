import { useCallback } from 'react';
import { fetchMemberships } from '../api/projectsApi';
import { useAsync } from './useAsync';

export function useMemberships(userId: number) {
  const load = useCallback((signal: AbortSignal) => fetchMemberships(userId, signal), [userId]);
  return useAsync(load);
}