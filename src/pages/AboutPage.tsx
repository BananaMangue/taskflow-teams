import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle('À propos – TaskFlow Teams');
  return (
    <section className="max-w-2xl">
      <h1 className="mb-3 text-2xl font-bold text-slate-900">À propos</h1>
      <p className="text-slate-700">
        TaskFlow Teams est un kanban d'équipe construit en React 19 et TypeScript, dans le cadre du
        module React du DITI4 (ISI).
      </p>
    </section>
    
  );
  
}