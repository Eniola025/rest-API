const express = require('express')
const router = express.Router()

// In-memory data store
let tasks = [
  { id: 1, title: 'Set up Node.js project', completed: true,  priority: 'high' },
  { id: 2, title: 'Install Express',         completed: true,  priority: 'high' },
  { id: 3, title: 'Create REST endpoints',   completed: false, priority: 'medium' },
  { id: 4, title: 'Test with curl',          completed: false, priority: 'low' },
]
let nextId = 5

// GET /tasks — return all tasks
router.get('/', (req, res) => {
  res.status(200).json({ success: true, count: tasks.length, data: tasks })
})

// GET /tasks/:id — return a single task
router.get('/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id))
  if (!task) {
    return res.status(404).json({ success: false, error: 'Task not found' })
  }
  res.status(200).json({ success: true, data: task })
})

// POST /tasks — create a new task
router.post('/', (req, res) => {
  const { title, priority } = req.body
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ success: false, error: 'title is required' })
  }
  const newTask = {
    id: nextId++,
    title: title.trim(),
    completed: false,
    priority: priority || 'medium',
  }
  tasks.push(newTask)
  res.status(201).json({ success: true, data: newTask })
})

// PUT /tasks/:id — replace a task
router.put('/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id))
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Task not found' })
  }
  const { title, completed, priority } = req.body
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ success: false, error: 'title is required' })
  }
  tasks[index] = {
    id: tasks[index].id,
    title: title.trim(),
    completed: completed !== undefined ? Boolean(completed) : tasks[index].completed,
    priority: priority || tasks[index].priority,
  }
  res.status(200).json({ success: true, data: tasks[index] })
})

// PATCH /tasks/:id — update part of a task
router.patch('/:id', (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id))
  if (!task) {
    return res.status(404).json({ success: false, error: 'Task not found' })
  }
  const { title, completed, priority } = req.body
  if (title !== undefined) task.title = title.trim()
  if (completed !== undefined) task.completed = Boolean(completed)
  if (priority !== undefined) task.priority = priority
  res.status(200).json({ success: true, data: task })
})

// DELETE /tasks/:id — remove a task
router.delete('/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id))
  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Task not found' })
  }
  const deleted = tasks.splice(index, 1)[0]
  res.status(200).json({ success: true, data: deleted })
})

module.exports = router
