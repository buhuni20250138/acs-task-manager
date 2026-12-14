import type { TaskStatus } from '../types/task';

interface StatusBadgeProps {
  status: TaskStatus;
}

const STATUS_CONFIG: Record<TaskStatus, { label: string; className: string }> = {
  todo: { label: 'To do', className: 'text-bg-secondary' },
  'in-progress': { label: 'In progress', className: 'text-bg-primary' },
  done: { label: 'Done', className: 'text-bg-success' },
};

function StatusBadge({ status }: StatusBadgeProps) {
  const { label, className } = STATUS_CONFIG[status];
  return <span className={`badge ${className}`}>{label}</span>;
}

export default StatusBadge;
