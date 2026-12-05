import { Link, Outlet, useParams } from 'react-router';
import { isNotFound } from '../api/http';
import { Board } from '../components/Board';
import { ErrorMessage } from '../components/ErrorMessage';
import { useProject } from '../hooks/useProject';
import { parseId } from '../utils/ids';
import { NotFoundPage } from './NotFoundPage';

interface ProjectBoardProps {
  projectId: number;
}

function ProjectBoard({ projectId }: ProjectBoardProps) {
  const { data: project, error, reload } = useProject(projectId);

  if (error) {
    if (isNotFound(error)) return <NotFoundPage />;
    return <ErrorMessage message={error.message} onRetry={reload} />;
  }

  return (
    <div className="flex flex-col gap-4">
      <Link to="/projects" className="text-sm text-indigo-600 hover:underline">
        ← Projets
      </Link>
      <h1 className="text-2xl font-bold text-slate-900">{project?.name ?? 'Chargement…'}</h1>
      <Board projectId={projectId} />
      <Outlet />
    </div>
  );
}

export function BoardPage() {
  const { projectId } = useParams();
  const id = parseId(projectId);

  // Invalid id (abc, 0, -1…): no request is made, we show the 404 directly
  if (id === null) return <NotFoundPage />;
  return <ProjectBoard projectId={id} />;
}