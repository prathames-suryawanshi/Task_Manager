import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const api = "http://localhost:8080/api/tasks";

  useEffect(() => {
    fetchTasks();
  }, []);

  function fetchTasks() {
    axios
      .get(api)
      .then((res) => setTasks(res.data))
      .catch((err) => console.error("❌ Error fetching tasks:", err));
  }

  function addTask(e) {
    e.preventDefault();
    if (!title.trim()) return;

    axios
      .post(api, { title, description: desc, completed: false })
      .then(() => {
        setTitle("");
        setDesc("");
        fetchTasks();
      })
      .catch((err) => console.error("❌ Error adding task:", err));
  }

  function deleteTask(id) {
    if (!window.confirm("Are you sure you want to delete this task?")) return;

    axios
      .delete(`${api}/${id}`)
      .then(() => fetchTasks())
      .catch((err) => console.error("❌ Error deleting task:", err));
  }

  function toggleComplete(task) {
    axios
      .put(`${api}/${task.id}`, { ...task, completed: !task.completed })
      .then(() => fetchTasks())
      .catch((err) => console.error("❌ Error updating task:", err));
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ color: "#007bff" }}>✅ Task Manager</h1>

      {/* Add Task Form */}
      <form onSubmit={addTask} style={{ marginBottom: "20px" }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          required
          style={{
            marginRight: "5px",
            padding: "5px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <input
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Description"
          style={{
            marginRight: "5px",
            padding: "5px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "6px 12px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          ➕ Add Task
        </button>
      </form>

      {/* Task List */}
      {tasks.length === 0 ? (
        <p style={{ color: "#888" }}>No tasks found. Add one above! 🚀</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tasks.map((t) => (
            <li
              key={t.id}
              style={{
                marginBottom: "10px",
                background: "#f8f9fa",
                padding: "10px",
                borderRadius: "5px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleComplete(t)}
                  style={{ marginRight: "8px" }}
                />
                <span
                  style={{
                    textDecoration: t.completed ? "line-through" : "none",
                    fontWeight: "bold",
                  }}
                >
                  {t.title}
                </span>
                {t.description && ` - ${t.description}`}
              </div>
              <button
                onClick={() => deleteTask(t.id)}
                style={{
                  backgroundColor: "#dc3545",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "5px 8px",
                  cursor: "pointer",
                }}
              >
                🗑 Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;