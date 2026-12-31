import {useTasks} from '../hooks/useTasks';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import TaskCard from '../components/TaskCard';
import EmptyState from '../components/EmptyState';
import { Link } from 'react-router-dom';

function TaskList() {
  const { tasks, loading, error, reload } = useTasks();

  if (loading) return <LoadingSpinner label="Loading tasks..." />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  return (
    <section>
      <h1 className="h3 mb-3">My tasks ({tasks.length})</h1>
      <Link to="/tasks/new" className="btn btn-primary mb-3">Add task</Link>
{tasks.length === 0 && (
  <EmptyState title="No tasks yet" message="Use Add task to create one." />
)}
      
      <div className="row g-3">
        {tasks.map((task) => (
          <div key={task.id} className="col-12 col-md-6 col-lg-4">
            <TaskCard task={task} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default TaskList;