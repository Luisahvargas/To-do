const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Base de datos en memoria
let tasks = [];
let currentId = 1;

// GET → listar todas las tareas
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// POST → crear una nueva tarea
app.post("/tasks", (req, res) => {
  const { title, completed } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "El título es obligatorio" });
  }

  const newTask = {
    id: currentId++,
    title,
    completed: completed || false,
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

// PUT → actualizar una tarea
app.put("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);
  const { title, completed } = req.body;

  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return res.status(404).json({ error: "Tarea no encontrada" });
  }

  if (title !== undefined) {
    if (title.trim() === "") {
      return res.status(400).json({ error: "El título no puede estar vacío" });
    }
    task.title = title;
  }

  if (completed !== undefined) {
    task.completed = completed;
  }

  res.json(task);
});

// DELETE → eliminar una tarea
app.delete("/tasks/:id", (req, res) => {
  const taskId = parseInt(req.params.id);

  tasks = tasks.filter((t) => t.id !== taskId);

  res.json({ message: "Tarea eliminada" });
});

// Servidor
app.listen(4000, () => {
  console.log("Servidor corriendo en http://localhost:4000");
});
