import { isRouteErrorResponse, Link, useRouteError } from 'react-router';
import { Header } from '../components/Header';

export function RouteError() {
  const error = useRouteError();

  let message = "Une erreur inattendue s'est produite.";
  if (isRouteErrorResponse(error)) {
    message = `${error.status} ${error.statusText}`;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-2xl p-6">
        <h1 className="text-2xl font-bold text-slate-900">Oups, quelque chose a cassé</h1>
        <p role="alert" className="mt-2 text-slate-700">
          {message}
        </p>
        <Link to="/projects" className="mt-4 inline-block text-indigo-600 hover:underline">
          Retour aux projets
        </Link>
      </main>
    </div>
  );
}