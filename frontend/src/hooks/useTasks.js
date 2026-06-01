import { useState, useEffect, useCallback } from 'react';
import { api } from '../api';

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTasks = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const data = await api.getTasks();
      setTasks(data);
    } catch (e) {
      setError(e.message);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const createTask = useCallback(async (body) => {
    const task = await api.createTask(body);
    setTasks(p => [task, ...p]);
    return task;
  }, []);

  const updateTask = useCallback(async (id, body) => {
    const updated = await api.updateTask(id, body);
    setTasks(p => p.map(t => t.id === id ? updated : t));
    return updated;
  }, []);

  const deleteTask = useCallback(async (id) => {
    await api.deleteTask(id);
    setTasks(p => p.filter(t => t.id !== id));
  }, []);

  return { tasks, loading, error, fetchTasks, createTask, updateTask, deleteTask };
}
