
let tasks = [
  {
    id: 1,
    title: "work",

    description: "work1",
    completed: true,
    createdAt: "2026-08-20",
    priority: "low",
  },
  {
    id: 2,
    title: "work",

    description: "work1",
    completed: false,
    createdAt: "2026-08-20",
    priority: "low" ,
  },
  {
    id: 3,
    title: "work",

    description: "work2",
    completed: false,
    createdAt: "2026-08-20",
    priority: "medium",
  },
  {
    id: 4,
    title: "work3",

    description: "work3",
    completed: true,
    createdAt: "2026-08-20",
    priority: "high"
  },
  
];
const gettasks = (req, res) => {
  const { search, status } = req.query;

  let result = tasks;

  if (search) {
    result = result.filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase()) || task.description.toLowerCase().includes(search.toLowerCase()),
    );
  }
  const completed = status == "true"
  if (status) {
    result = result.filter(
      (task) => task.completed === completed,
    );
  }

  res.json(result);
};

const gettaskById = (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: "task not found",
    });
  }

  res.json(task);
};

const createtask = (req, res) => {
  const { title, description, completed, priority } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Name is required",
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
  };

  tasks.push(newtask);

  res.status(201).json(newtask);
};

const updatetask = (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: "task not found",
    });
  }

  const { title, description, completed, priority } = req.body;

  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (completed !== undefined) task.completed = completed;
  if (priority !== undefined) task.priority = priority;

  res.json(task);
};
const updatetaskForPatch = (req, res) => {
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

const deletetask = (req, res) => {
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

router.get("/", gettasks);
router.get("/:id", gettaskById);
router.post("/", createtask);
router.put("/:id", updatetask);
router.patch("/:id/toggle", updatetaskForPatch);
router.delete("/:id", deletetask);

module.exports = router;
