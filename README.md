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
sort
```

search - searches in the task title or description
status - filters by completion status (`true` or `false`)
sort - sorts by `date`, `priority`, or `title`
Example:

```http
GET /api/tasks?search=task&status=true&sort=date
```
### Get a task by ID

```http
GET /api/tasks/:id
Example:

GET /api/tasks/1
### Create a task

```http
POST /api/tasks
```

Request body:

```json
{
  "id": 1,
  "title": "Complete assignment",
  "description": "Finish the task manager assignment",
  "completed": false,
  "createdAt": "2026-08-20",
  "priority": "high",
  "dueDate": "2026-08-30"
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

#### 2. Validation
זה משהו שכדאי מאוד לתעד, כי השקעת בזה גם ב־frontend וגם ב־backend:

```markdown
## Validation

- Title is required and cannot be empty.
- Priority must be `low`, `medium`, or `high`.
- Completed must be a boolean.
- Due date must use `YYYY-MM-DD` format.
- Due date must be today or a future date.
## Assumptions & Design Decisions

- Tasks are managed through the provided REST API.
- The frontend uses React hooks for state and lifecycle management.
- The endless carousel was implemented using React and vanilla JavaScript without an external carousel library.
- Tasks are duplicated in the carousel to create a continuous scrolling effect.
- When there is only one task, it is not duplicated to avoid displaying the same task twice.
- Regular CSS is used for styling without a CSS framework.
- API requests are separated into a dedicated service file.
- Tasks can be reordered using native HTML5 Drag & Drop.
- Loading and error states are displayed when fetching or updating tasks.

## Time Spent

| Part                   |        Time |
| ---------------------- | ----------: |
| Backend API            |  90 minutes |
| Frontend functionality |  90 minutes |
| Styling                |  30 minutes |
| Testing & debugging    |  30 minutes |
| **Total**              | **4 hours** |
