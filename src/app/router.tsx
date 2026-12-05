import { createBrowserRouter, Navigate } from 'react-router';
import { AboutPage } from '../pages/AboutPage';
import { BoardPage } from '../pages/BoardPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { RouteError } from '../pages/RouteError';
import { TaskDetailPanel } from '../pages/TaskDetailPanel';
import { AppLayout } from './AppLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Navigate to="/projects" replace /> },
      { path: 'projects', element: <ProjectsPage /> },
      {
        path: 'projects/:projectId',
        element: <BoardPage />,
        children: [{ path: 'tasks/:taskId', element: <TaskDetailPanel /> }],
      },
      { path: 'about', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);