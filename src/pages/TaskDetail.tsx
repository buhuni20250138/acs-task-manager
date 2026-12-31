import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTask } from '../hooks/useTask';
import { deleteTask } from '../services/taskService';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import ConfirmModal from '../components/ConfirmModal';

function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const { task, loading, error } = useTask(id);
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  if (loading) return <LoadingSpinner label="Loading task..." />;
  if (error || task === null) return <ErrorMessage message={error ?? 'Task not found'} />;

  const handleDelete = async () => {
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteTask(task.id);
      navigate('/tasks');
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Could not delete the task');
      setDeleting(false);
      setConfirming(false);
    }
  };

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

      {deleteError && <ErrorMessage message={deleteError} />}
      <div className="d-flex gap-2">
        <Link to={`/tasks/${task.id}/edit`} className="btn btn-primary">Edit</Link>
        <button type="button" className="btn btn-danger" onClick={() => setConfirming(true)}>Delete</button>
      </div>
      {confirming && (
        <ConfirmModal
          title="Delete task"
          message={`Delete "${task.title}"?`}
          confirmLabel="Delete"
          busy={deleting}
          onConfirm={handleDelete}
          onCancel={() => setConfirming(false)}
        />
      )}
    </section>
  );
}

export default TaskDetail;