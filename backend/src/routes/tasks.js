const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { tasks } = require('../store');
const auth = require('../middleware/auth');

const router = express.Router();
const STAGES = ['todo', 'in_progress', 'done'];

router.use(auth);

// GET all tasks for current user
router.get('/', (req, res) => {
  const userTasks = [...tasks.values()]
    .filter(t => t.userId === req.user.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(userTasks);
});

// POST create task
router.post('/', (req, res) => {
  const { title, description, stage = 'todo' } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });
  if (!STAGES.includes(stage)) return res.status(400).json({ error: 'Invalid stage' });

  const task = {
    id: uuidv4(),
    userId: req.user.id,
    title: title.trim(),
    description: description?.trim() || '',
    stage,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  tasks.set(task.id, task);
  res.status(201).json(task);
});

// PATCH update task
router.patch('/:id', (req, res) => {
  const task = tasks.get(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  if (task.userId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });

  const { title, description, stage } = req.body;
  if (stage && !STAGES.includes(stage)) return res.status(400).json({ error: 'Invalid stage' });

  const updated = {
    ...task,
    title: title?.trim() ?? task.title,
    description: description?.trim() ?? task.description,
    stage: stage ?? task.stage,
    updatedAt: new Date().toISOString()
  };
  tasks.set(task.id, updated);
  res.json(updated);
});

// DELETE task
router.delete('/:id', (req, res) => {
  const task = tasks.get(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  if (task.userId !== req.user.id) return res.status(403).json({ error: 'Forbidden' });

  tasks.delete(req.params.id);
  res.json({ message: 'Task deleted' });
});

module.exports = router;
