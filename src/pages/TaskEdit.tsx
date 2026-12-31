import { useNavigate, useParams } from 'react-router-dom';
import { useTask } from '../hooks/useTask';
import { updateTask } from '../services/taskService';
import TaskForm from '../components/TaskForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import type { TaskInput } from '../types/task';

function TaskEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { task, loading, error } = useTask(id);

  if (loading) return <LoadingSpinner label="Loading task..." />;
  if (error || task === null) return <ErrorMessage message={error ?? 'Task not found'} />;

  const { id: taskId, ...initialValues } = task;

  const handleUpdate = async (values: TaskInput) => {
    await updateTask(taskId, values);
    navigate(`/tasks/${taskId}`);
  };

  return (
    <section className="col-12 col-lg-8">
      <h1 className="h3 mb-3">Edit task</h1>
      <TaskForm
        initialValues={initialValues}
        submitLabel="Save changes"
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/tasks/${taskId}`)}
      />
    </section>
  );
}

export default TaskEdit;