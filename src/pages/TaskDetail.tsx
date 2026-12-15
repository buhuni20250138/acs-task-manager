import { Link, useParams } from 'react-router-dom';
import { useTask } from '../hooks/useTask';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const { task, loading, error } = useTask(id);

  if (loading) return <LoadingSpinner label="Loading task..." />;
  if (error || task === null) return <ErrorMessage message={error ?? 'Task not found'} />;

  return (
    <section className="col-12 col-lg-8">
      <Link to="/tasks" className="small">← Back to tasks</Link>
      <div className="d-flex justify-content-between align-items-start gap-2 mt-2">
        <h1 className="h3">{task.title}</h1>
        <StatusBadge status={task.status} />
      </div>
      <p>{task.description || 'No description provided.'}</p>
      <dl className="row">
        <dt className="col-4">Priority</dt><dd className="col-8">{task.priority}</dd>
        <dt className="col-4">Category</dt><dd className="col-8">{task.category}</dd>
        <dt className="col-4">Due date</dt><dd className="col-8">{task.dueDate}</dd>
      </dl>
    </section>
  );
}

export default TaskDetail;