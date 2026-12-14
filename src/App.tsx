import { useTasks } from './hooks/useTasks';

function App() {
  const { tasks, loading, error } = useTasks();

  if (loading) return <p>Loading tasks…</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Tasks ({tasks.length})</h1>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title} – {task.status}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;