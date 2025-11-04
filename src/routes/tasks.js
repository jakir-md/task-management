import express from "express";
const router = express.Router();

const tasks = [
  { id: 1, title: "Buy groceries", completed: false, priority: "medium", createdAt: new Date() },
  { id: 2, title: "Clean the house", completed: true, priority: "low", createdAt: new Date() },
  { id: 3, title: "Finish project", completed: false, priority: "high", createdAt: new Date() },
  { id: 4, title: "Pay bills", completed: true, priority: "medium", createdAt: new Date() },
  { id: 5, title: "Call mom", completed: false, priority: "low", createdAt: new Date() }
];

router.get("/tasks", (req, res) => {
  res.json(tasks);
});

router.get("/task/:id", (req, res) => {
  const id = req.params.id;

  if (isNaN(id)) {
    return res.status(400).json({ error: "Invalid ID format" });
  }

  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json(task);
});

export default router;
