import type { TaskStatus } from '../api/types';
import { STATUSES, STATUS_LABELS } from '../data/labels';

interface StatusFilterProps {
  value: TaskStatus | undefined;
  onStatusChange: (status: TaskStatus | undefined) => void;
}

interface FilterButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function FilterButton({ label, active, onClick }: FilterButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full px-3 py-1 text-sm font-medium ${
        active ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 ring-1 ring-slate-300'
      }`}
    >
      {label}
    </button>
  );
}

export function StatusFilter({ value, onStatusChange }: StatusFilterProps) {
  return (
    <div role="group" aria-label="Filtrer par statut" className="flex flex-wrap gap-2">
      <FilterButton label="Tous" active={value === undefined} onClick={() => onStatusChange(undefined)} />
      {STATUSES.map((s) => (
        <FilterButton
          key={s}
          label={STATUS_LABELS[s]}
          active={value === s}
          onClick={() => onStatusChange(s)}
        />
      ))}
    </div>
  );
}