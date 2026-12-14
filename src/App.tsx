import { useTasks } from './hooks/useTasks';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import TaskCard from './components/TaskCard';

function App() {
  const { tasks, loading, error,reload } = useTasks();

  if (loading) return<LoadingSpinner label="Loading tasks…"/>;
  if (error) return < ErrorMessage message = {error} onRetry ={reload} />;

  return (
  <div className="container py-4">
      <h1 className="h3 mb-3">My tasks ({tasks.length})</h1>
      <div className="row g-3">
        {tasks.map((task) => (
          <div key={task.id} className="col-12 col-md-6 col-lg-4">
            <TaskCard task={task} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;