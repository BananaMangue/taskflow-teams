import { Link, Outlet, useParams } from 'react-router';
import { isNotFound } from '../api/http';
import { useCurrentUser } from '../auth/useAuth';
import { Board } from '../components/Board';
import { ErrorMessage } from '../components/ErrorMessage';
import { useMemberships } from '../hooks/useMemberships';
import { useProject } from '../hooks/useProject';
import { parseId } from '../utils/ids';
import { NotFoundPage } from './NotFoundPage';

function AccessDenied() {
  return (
    <section className="py-16 text-center">
      <p className="text-6xl font-bold text-slate-300">403</p>
      <h1 className="mt-2 text-xl font-semibold text-slate-800">Accès refusé</h1>
      <p className="mt-1 text-slate-600">Vous n'êtes pas membre de ce projet.</p>
      <Link to="/projects" className="mt-4 inline-block text-indigo-600 hover:underline">
        Retour aux projets
      </Link>
    </section>
  );
}

interface ProjectBoardProps {
  projectId: number;
}

function ProjectBoard({ projectId }: ProjectBoardProps) {
  const user = useCurrentUser();
  const { data: project, error: projectError, reload: reloadProject } = useProject(projectId);
  const {
    data: memberships,
    error: membershipsError,
    reload: reloadMemberships,
  } = useMemberships(user.id);

  if (projectError) {
    if (isNotFound(projectError)) return <NotFoundPage />;
    return <ErrorMessage message={projectError.message} onRetry={reloadProject} />;
  }
  if (membershipsError) {
    return <ErrorMessage message={membershipsError.message} onRetry={reloadMemberships} />;
  }
  if (memberships === null) {
    return <p className="text-sm text-slate-500">Chargement…</p>;
  }

  const membership = memberships.find((m) => m.projectId === projectId);
  if (membership === undefined) return <AccessDenied />;

  return (
    <div className="flex flex-col gap-4">
      <Link to="/projects" className="text-sm text-indigo-600 hover:underline">
        ← Projets
      </Link>
      <h1 className="text-2xl font-bold text-slate-900">{project?.name ?? 'Chargement…'}</h1>
      <Board projectId={projectId} canDelete={membership.role === 'OWNER'} />
      <Outlet />
    </div>
  );
}

export function BoardPage() {
  const { projectId } = useParams();
  const id = parseId(projectId);

  if (id === null) return <NotFoundPage />;
  return <ProjectBoard projectId={id} />;
}