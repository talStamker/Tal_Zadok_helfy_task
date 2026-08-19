# Task Manager App

A full-stack task management application built with React and Node.js/Express.

## Installation & Setup

### Backend

Open a terminal and run:

```bash
cd backend
npm install
npm start
```

The backend runs on:

```text
http://localhost:4000
```

### Frontend

Open another terminal and run:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on:

```text
http://localhost:3000
```

## API Documentation

### Get all tasks

```http
GET /api/tasks
```

Optional query parameters:

```text
search
status
```

task include in title or description
Example:

```http
GET /api/tasks?search=task&status=true
```

### Create a task

```http
POST /api/tasks
```

Request body:

```json
{
  "title": "Complete assignment",
  "description": "Finish the task manager assignment",
  "priority": "high"
}
```

### Update a task

```http
PUT /api/tasks/:id
```

### Delete a task

```http
DELETE /api/tasks/:id
```

### Toggle task completion
change just the status of the task
```http
PATCH /api/tasks/:id/toggle
```

## Assumptions & Design Decisions

- Tasks are managed through the provided REST API.
- The frontend uses React hooks for state and lifecycle management.
- The endless carousel was implemented using React and vanilla JavaScript without an external carousel library.
- Tasks are duplicated in the carousel to create a continuous scrolling effect.
- When there is only one task, it is not duplicated to avoid displaying the same task twice.
- Regular CSS is used for styling without a CSS framework.
- API requests are separated into a dedicated service file.

## Time Spent

| Part                   |        Time |
| ---------------------- | ----------: |
| Backend API            |  90 minutes |
| Frontend functionality |  90 minutes |
| Styling                |  30 minutes |
| Testing & debugging    |  30 minutes |
| **Total**              | **4 hours** |
