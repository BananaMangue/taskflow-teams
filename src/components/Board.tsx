import { useState } from 'react';
import type { Task, TaskDraft, TaskStatus } from '../api/types';
import { STATUSES, STATUS_LABELS } from '../data/labels';
import { filterByTitle, nextTaskId } from '../utils/tasks';
import { Column } from './Column';
import { SearchBar } from './SearchBar';
import { TaskCard } from './TaskCard';
import { TaskForm } from './TaskForm';
import { TaskStats } from './TaskStats';

interface BoardProps {
  initialTasks: Task[];
}

const PROJECT_ID = 1;

export function Board({ initialTasks }: BoardProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [query, setQuery] = useState('');

  // Derived values: recomputed on each render, never stored in state
  const visibleTasks = filterByTitle(tasks, query);

  function handleCreateTask(draft: TaskDraft) {
    const createdAt = new Date().toISOString();
    setTasks((prev) => [
      {
        ...draft,
        id: nextTaskId(prev),
        projectId: PROJECT_ID,
        status: 'TODO',
        assigneeId: null,
        createdAt,
      },
      ...prev,
    ]);
  }

  function handleStatusChange(id: number, status: TaskStatus) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  }

  function handleDeleteTask(id: number) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="flex flex-col gap-6">
      <TaskStats tasks={tasks} />
      <TaskForm onCreate={handleCreateTask} />
      <SearchBar value={query} onSearchChange={setQuery} />
      <div className="grid gap-4 md:grid-cols-3">
        {STATUSES.map((status) => {
          const columnTasks = visibleTasks.filter((t) => t.status === status);
          return (
            <Column key={status} title={STATUS_LABELS[status]} count={columnTasks.length}>
              {columnTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDeleteTask}
                />
              ))}
            </Column>
          );
        })}
      </div>
    </div>
  );
}