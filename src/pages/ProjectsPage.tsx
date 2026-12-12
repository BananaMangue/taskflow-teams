import { Link } from 'react-router';
import { ErrorMessage } from '../components/ErrorMessage';
import { ROLE_LABELS } from '../data/labels';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useMemberships } from '../hooks/useMemberships';
import { useCurrentUser } from '../auth/useAuth';
export function ProjectsPage() {
  useDocumentTitle('Projets – TaskFlow Teams');
  const user = useCurrentUser();
  const { data: memberships, isLoading, error, reload } = useMemberships(user.id);
  if (isLoading) return <p className="text-sm text-slate-500">Chargement des projets…</p>;
  if (error) return <ErrorMessage message={error.message} onRetry={reload} />;
  if (memberships === null || memberships.length === 0) {
    return <p className="text-slate-600">Vous n'êtes membre d'aucun projet.</p>;
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-slate-900">Mes projets</h1>
      <ul className="grid gap-4 md:grid-cols-2">
        {memberships.map((m) => (
          <li key={m.id}>
            <Link
              to={`/projects/${m.project.id}`}
              className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-indigo-400"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-semibold text-slate-900">{m.project.name}</h2>
                <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-800">
                  {ROLE_LABELS[m.role]}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{m.project.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}