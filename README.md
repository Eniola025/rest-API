# TaskFlow REST API

A simple REST API built with Node.js and Express.

## Setup

```bash
npm install
node server.js
```

Server runs on http://localhost:3000

## Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | /tasks | Get all tasks |
| GET | /tasks/:id | Get one task |
| POST | /tasks | Create a task |
| PUT | /tasks/:id | Replace a task |
| PATCH | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |

## Sample Requests

**Get all tasks**
```bash
curl http://localhost:3000/tasks
```

**Create a task**
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"My new task","priority":"high"}'
```

**Update completed status**
```bash
curl -X PATCH http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
```

**Delete a task**
```bash
curl -X DELETE http://localhost:3000/tasks/1
```
