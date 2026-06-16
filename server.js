const express = require('express')
const tasksRouter = require('./routes/tasks')

const app = express()
const PORT = 3000

// Middleware — parse incoming JSON bodies
app.use(express.json())

// Routes
app.use('/tasks', tasksRouter)

// Root health check
app.get('/', (req, res) => {
  res.json({ message: 'TaskFlow API is running', version: '1.0.0' })
})

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})
