import type { Task } from '../api/types';

export const mockTasks: Task[] = [
  { id: 1, projectId: 1, title: 'Maquette de la page de login', description: 'Dessiner le formulaire email / mot de passe.', status: 'TODO', priority: 'HIGH', assigneeId: 1, dueDate: '2026-11-10', createdAt: '2026-11-01T09:00:00Z' },
  { id: 2, projectId: 1, title: 'Définir le contrat d’API', description: 'Lister les routes et les codes de retour.', status: 'TODO', priority: 'MEDIUM', assigneeId: 2, dueDate: '2026-12-05', createdAt: '2026-11-02T10:30:00Z' },
  { id: 3, projectId: 1, title: 'Rédiger le README', description: 'Installation et comptes de test.', status: 'TODO', priority: 'LOW', assigneeId: null, dueDate: null, createdAt: '2026-11-03T14:00:00Z' },
  { id: 4, projectId: 1, title: 'Composant Board', description: 'Trois colonnes avec compteurs.', status: 'DOING', priority: 'HIGH', assigneeId: 1, dueDate: '2026-11-18', createdAt: '2026-11-04T08:15:00Z' },
  { id: 5, projectId: 1, title: 'Badge de priorité', description: 'Couleurs LOW / MEDIUM / HIGH.', status: 'DOING', priority: 'MEDIUM', assigneeId: 3, dueDate: '2026-12-01', createdAt: '2026-11-05T11:45:00Z' },
  { id: 6, projectId: 1, title: 'Configurer Tailwind v4', description: 'Plugin Vite et import CSS.', status: 'DOING', priority: 'LOW', assigneeId: 2, dueDate: '2026-11-30', createdAt: '2026-11-06T16:20:00Z' },
  { id: 7, projectId: 1, title: 'Initialiser le dépôt Git', description: 'Premier commit poussé.', status: 'DONE', priority: 'MEDIUM', assigneeId: 1, dueDate: '2026-11-08', createdAt: '2026-11-01T08:00:00Z' },
  { id: 8, projectId: 1, title: 'Créer le projet Vite', description: 'Template react-ts.', status: 'DONE', priority: 'LOW', assigneeId: 2, dueDate: '2026-11-05', createdAt: '2026-11-01T07:30:00Z' },
];