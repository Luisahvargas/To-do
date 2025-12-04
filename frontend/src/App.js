import React, { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:4000/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  // Mensajes
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  // Mostrar mensajes
  const showMessage = (text, type) => {
    setMessage(text);
    setMessageType(type);

    setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 2500);
  };

  // Cargar tareas
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch(() => showMessage("Error al cargar tareas", "error"));
  }, []);

  // Crear tareas
  const addTask = () => {
    if (title.trim() === "") {
      return showMessage("El título no puede estar vacío", "error");
    }

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, completed: false }),
    })
      .then((res) => res.json())
      .then((newTask) => {
        setTasks([...tasks, newTask]);
        setTitle("");
        showMessage("Tarea creada con éxito", "success");
      })
      .catch(() => showMessage("Error al crear tarea", "error"));
  };

  // Eliminar tareas
  const deleteTask = (id) => {
    fetch(`${API_URL}/${id}`, { method: "DELETE" })
      .then(() => {
        setTasks(tasks.filter((t) => t.id !== id));
        showMessage("Tarea eliminada", "success");
      })
      .catch(() => showMessage("Error al eliminar", "error"));
  };

  // Cambiar estado
  const toggleCompleted = (task) => {
    fetch(`${API_URL}/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !task.completed }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks(tasks.map((t) => (t.id === task.id ? updated : t)));
        showMessage("Estado actualizado", "success");
      })
      .catch(() => showMessage("Error al actualizar", "error"));
  };

  // Guardar edición
  const saveEdit = (task) => {
    if (editingTitle.trim() === "") {
      return showMessage("El título no puede estar vacío", "error");
    }

    fetch(`${API_URL}/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editingTitle }),
    })
      .then((res) => res.json())
      .then((updated) => {
        setTasks(tasks.map((t) => (t.id === task.id ? updated : t)));
        setEditingId(null);
        setEditingTitle("");
        showMessage("Tarea editada correctamente", "success");
      })
      .catch(() => showMessage("Error al editar", "error"));
  };

  // Cancelar edición
  const cancelEdit = () => {
    setEditingId(null);
    setEditingTitle("");
  };

  return (
    <div className="container">

      {/*Alertas*/}
      {message && <div className={`alert ${messageType}`}>{message}</div>}

      {/*Formulario*/}
      <div className="left">
        <h2>Nueva Tarea</h2>

        <input
          type="text"
          placeholder="Escribe una tarea..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input" />

        <button className="btn add" onClick={addTask}>
          Agregar Tarea
        </button>
      </div>

      {/*Listado*/}
      <div className="right">
        <h2>Listado de Tareas</h2>

        {/*Encabezados*/}
        <div className="task-header">
          <span>Tareas</span>
          <span>Estado</span>
          <span>Acciones</span>
        </div>

        {tasks.map((task) => (
          <div className="task-card" key={task.id}>

            {/*Editando*/}
            {editingId === task.id ? (
              <>
                <input
                  className="input-edit"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                />

                <div className="task-actions">
                  <button className="btn save" onClick={() => saveEdit(task)}>
                    Guardar
                  </button>
                  <button className="btn cancel" onClick={cancelEdit}>
                    Cancelar
                  </button>
                </div>
              </>
            ) : (
              <>
                {/*Título*/}
                <span>{task.title}</span>

                {/*Estado correcto*/}
                <span
                  className={`status-badge ${task.completed ? "status-done" : "status-pending"
                    }`}
                >
                  {task.completed ? "Completado" : "Pendiente"}
                </span>

                {/*Acciones*/}
                <div className="task-actions">
                  <button
                    className="btn complete"
                    onClick={() => toggleCompleted(task)}
                  >
                    {task.completed ? "Desmarcar" : "Completar"}
                  </button>

                  <button
                    className="btn edit"
                    onClick={() => {
                      setEditingId(task.id);
                      setEditingTitle(task.title);
                    }}>Editar
                  </button>

                  <button
                    className="btn delete"
                    onClick={() => deleteTask(task.id)}>
                    Eliminar
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
