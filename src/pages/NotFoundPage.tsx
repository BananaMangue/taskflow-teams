import { Link } from 'react-router';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Introuvable – TaskFlow Teams');
  return (
    <section className="py-16 text-center">
      <p className="text-6xl font-bold text-slate-300">404</p>
      <h1 className="mt-2 text-xl font-semibold text-slate-800">Page introuvable</h1>
      <Link to="/projects" className="mt-4 inline-block text-indigo-600 hover:underline">
        Retour aux projets
      </Link>
    </section>
  );
}