let tasks = [
  {
    id: 1,
    title: "work",

    description: "work1",
    completed: true,
    createdAt: "2026-08-22",
    priority: "low",
    dueDate: "2026-08-22",
  },
  {
    id: 2,
    title: "work",

    description: "work1",
    completed: false,
    createdAt: "2026-08-13",
    priority: "low",
    dueDate: "2026-08-22",
  },
  {
    id: 3,
    title: "work",

    description: "work2",
    completed: false,
    createdAt: "2026-08-20",
    priority: "medium",
    dueDate: "2026-08-22",
  },
  {
    id: 4,
    title: "work3",

    description: "work3",
    completed: true,
    createdAt: "2026-08-20",
    priority: "high",
    dueDate: "2026-08-22",
  },
];
// GET    /api/tasks
const getTasks = (req, res) => {
  const { search, status, sort } = req.query;

  let result = [...tasks];
  if (search) {
    result = result.filter(
      (task) =>
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase()),
    );
  }
  const completed = status === "true";
  if (status) {
    result = result.filter((task) => task.completed === completed);
  }
  if (sort) {
    if (sort === "date") {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    if (sort === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sort === "priority") {
      const priorityOrder = {
        high: 3,
        medium: 2,
        low: 1,
      };
      result.sort(
        (a, b) => priorityOrder[b.priority] - priorityOrder[a.priority],
      );
    }
  }

  res.json(result);
};
// GET    /api/tasks/:id
const getTaskById = (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: "task not found",
    });
  }

  res.json(task);
};

function isValidDateOnly(dateString) {
  if (typeof dateString !== "string") {
    return false;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
    return false;
  }
  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}
// POST   /api/tasks
const createTask = (req, res) => {
  const { title, description, completed, priority, dueDate } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({
      message: "Title is required",
    });
  }
  if (!["low", "medium", "high"].includes(priority)) {
    return res.status(400).json({
      message: "Invalid priority",
    });
  }
  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({
      message: "Completed must be a boolean",
    });
  }
  if (dueDate !== undefined && !isValidDateOnly(dueDate)) {
    return res.status(400).json({
      message: "Invalid due date. Use YYYY-MM-DD format",
    });
  }
  const now = new Date();

  const date = now.toISOString().split("T")[0];
  const newtask = {
    id: tasks.length > 0 ? Math.max(...tasks.map((task) => task.id)) + 1 : 1,
    title,
    description,
    completed,
    createdAt: date,
    priority,
    dueDate,
  };

  tasks.push(newtask);

  res.status(201).json(newtask);
};

// PUT    /api/tasks/:id
const updateTask = (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return res.status(400).json({
      message: "task not found",
    });
  }

  const { title, description, completed, priority, dueDate } = req.body;

  if (title !== undefined && !title.trim()) {
    return res.status(400).json({
      message: "Title cannot be empty",
    });
  }
  if (priority !== undefined && !["low", "medium", "high"].includes(priority)) {
    return res.status(400).json({
      message: "Invalid priority",
    });
  }
  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({
      message: "Completed must be a boolean",
    });
  }
  if (dueDate !== undefined && !isValidDateOnly(dueDate)) {
    return res.status(400).json({
      message: "Invalid due date. Use YYYY-MM-DD format",
    });
  }

  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (completed !== undefined) task.completed = completed;
  if (priority !== undefined) task.priority = priority;
  if (dueDate !== undefined) task.dueDate = dueDate;

  res.json(task);
};
// PATCH    /api/tasks/:id
const updateTaskForPatch = (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: "task not found",
    });
  }

  task.completed = !task.completed;

  res.json(task);
};
//DELETE /api/tasks/:id
const deleteTask = (req, res) => {
  const id = Number(req.params.id);

  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "task not found",
    });
  }

  const deleted = tasks.splice(index, 1)[0];

  res.json(deleted);
};

const express = require("express");
const router = express.Router();

router.get("/", getTasks);
router.get("/:id", getTaskById);
router.post("/", createTask);
router.put("/:id", updateTask);
router.patch("/:id/toggle", updateTaskForPatch);
router.delete("/:id", deleteTask);

module.exports = router;
