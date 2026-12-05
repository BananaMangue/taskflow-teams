import { useCallback } from 'react';
import { fetchProject } from '../api/projectsApi';
import { useAsync } from './useAsync';

export function useProject(projectId: number) {
  const load = useCallback((signal: AbortSignal) => fetchProject(projectId, signal), [projectId]);
  return useAsync(load);
}