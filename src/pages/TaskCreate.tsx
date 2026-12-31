import { useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import { createTask } from '../services/taskService';
import type { TaskInput } from '../types/task';

const EMPTY_TASK: TaskInput = {
  title: '', description: '', status: 'todo',
  priority: 'medium', dueDate: '', category: '',
};

function TaskCreate() {
  const navigate = useNavigate();

  const handleCreate = async (values: TaskInput) => {
    await createTask(values);
    navigate('/tasks');
  };

  return (
    <section className="col-12 col-lg-8">
      <h1 className="h3 mb-3">New task</h1>
      <TaskForm initialValues={EMPTY_TASK} submitLabel="Create task"
        onSubmit={handleCreate} onCancel={() => navigate('/tasks')} />
    </section>
  );
}

export default TaskCreate;