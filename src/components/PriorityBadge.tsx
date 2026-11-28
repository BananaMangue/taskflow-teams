import type { Priority } from '../api/types';
import { PRIORITY_LABELS } from '../data/labels';

interface PriorityBadgeProps {
  priority: Priority;
}

const STYLES: Record<Priority, string> = {
  LOW: 'bg-green-100 text-green-800',
  MEDIUM: 'bg-yellow-100 text-yellow-800',
  HIGH: 'bg-red-100 text-red-800',
};

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STYLES[priority]}`}>
      {PRIORITY_LABELS[priority]}
    </span>
  );
}