import { useEffect, useState } from 'react';
import { getTaskById } from '../services/taskService';
import type { Task } from '../types/task';

export function useTask(idParam: string | undefined) {
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const id = Number(idParam);
    if (!Number.isInteger(id)) {
      setError('Invalid task id');
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    getTaskById(id)
      .then((result) => {
        if (!cancelled) setTask(result);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Something went wrong');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [idParam]);

  return { task, loading, error };
}
