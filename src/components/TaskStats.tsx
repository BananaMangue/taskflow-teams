import type { Task } from '../api/types';
import { computeStats } from '../utils/tasks';

interface TaskStatsProps {
  tasks: Task[];
}

interface StatItemProps {
  label: string;
  value: string | number;
}

function StatItem({ label, value }: StatItemProps) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 text-center shadow-sm">
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  );
}

export function TaskStats({ tasks }: TaskStatsProps) {
  const { total, done, progress, overdue } = computeStats(tasks);

  return (
    <section aria-label="Statistiques" className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatItem label="Total" value={total} />
        <StatItem label="Terminées" value={done} />
        <StatItem label="Avancement" value={`${progress} %`} />
        <StatItem label="En retard" value={overdue} />
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full bg-indigo-600" style={{ width: `${progress}%` }} />
      </div>
    </section>
  );
}