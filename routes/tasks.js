const express = require("express");
const router = express.Router();

let tasks = []; // In-memory storage
let currentId = 1;

// ➕ Add Task
router.post("/", (req, res) => {
  const { title, description } = req.body;
  if (!title) return res.status(400).json({ error: "Title is required" });

  const newTask = { id: currentId++, title, description, completed: false };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// 📄 Get All Tasks
router.get("/", (req, res) => {
  res.json(tasks);
});

// 🔍 Get Task by ID
router.get("/:id", (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

// ✏️ Update Task
router.put("/:id", (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });

  const { title, description, completed } = req.body;
  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (completed !== undefined) task.completed = completed;

  res.json(task);
});

// 🗑️ Delete Task
router.delete("/:id", (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id));
  if (taskIndex === -1) return res.status(404).json({ error: "Task not found" });

  const deletedTask = tasks.splice(taskIndex, 1);
  res.json(deletedTask[0]);
});

module.exports = router;
