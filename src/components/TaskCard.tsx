import type { Task } from '../types/task';
import StatusBadge from './StatusBadge';
import { Link } from 'react-router-dom';

interface TaskCardProps {
  task: Task;
}

function TaskCard({ task }: TaskCardProps) {
  return (
    <article className="card h-100 shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
          <h3 className="h5 card-title mb-0">{task.title}</h3>
          <StatusBadge status={task.status} />
        </div>
        <p className="card-text text-muted">{task.description}</p>
        <p className="small mb-0">
          Priority: <strong>{task.priority}</strong> · Due: {task.dueDate}
        </p>
        <Link to={`/tasks/${task.id}`} className="btn btn-outline-primary btn-sm mt-3">
          View details
        </Link>
      </div>
    </article>
  );
}

export default TaskCard;