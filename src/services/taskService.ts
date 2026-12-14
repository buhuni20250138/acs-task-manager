import type { Task, TaskInput } from '../types/task';

const DATA_URL = `${import.meta.env.BASE_URL}data/tasks.json`;
const DELAY_MS = 500;

let tasksCache: Task[] | null = null;

const delay = (ms: number = DELAY_MS): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

async function ensureLoaded(): Promise<Task[]> {
  if (tasksCache === null) {
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`Could not load tasks (HTTP ${response.status})`);
    }
    tasksCache = (await response.json()) as Task[];
  }
  return tasksCache;
}

export async function getTasks(): Promise<Task[]> {
  const tasks = await ensureLoaded();
  await delay();
  return [...tasks];
}

export async function getTaskById(id: number): Promise<Task> {
  const tasks = await getTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) throw new Error(`Task ${id} was not found`);
  return task;
}

export async function createTask(input: TaskInput): Promise<Task> {
  const tasks = await ensureLoaded();
  await delay();
  const nextId = tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  const task: Task = { id: nextId, ...input };
  tasksCache = [...tasks, task];
  return task;
}

export async function updateTask(id: number, input: TaskInput): Promise<Task> {
  const tasks = await ensureLoaded();
  await delay();
  if (!tasks.some((t) => t.id === id)) throw new Error(`Task ${id} was not found`);
  const updated: Task = { id, ...input };
  tasksCache = tasks.map((t) => (t.id === id ? updated : t));
  return updated;
}

export async function deleteTask(id: number): Promise<void> {
  const tasks = await ensureLoaded();
  await delay();
  if (!tasks.some((t) => t.id === id)) throw new Error(`Task ${id} was not found`);
  tasksCache = tasks.filter((t) => t.id !== id);
}