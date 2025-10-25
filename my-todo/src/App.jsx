import { useState, useEffect } from "react";
import "./index.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addOrEditTask = () => {
    if (!newTask.trim()) return;

    if (editId !== null) {
      setTasks(tasks.map(t => (t.id === editId ? { ...t, text: newTask, priority } : t)));
      setEditId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), text: newTask, completed: false, priority }]);
    }
    setNewTask("");
    setPriority("Medium");
  };

  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));
  const toggleComplete = (id) => setTasks(tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const editTask = (task) => {
    setNewTask(task.text);
    setPriority(task.priority);
    setEditId(task.id);
  };

  const filtered = tasks
    .filter(t => t.text.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const order = { High: 1, Medium: 2, Low: 3 };
      return order[a.priority] - order[b.priority];
    });

  return (
    <div className="app">
      <h1>📝 React To-Do App</h1>

      <div className="input-area">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter task..."
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <button onClick={addOrEditTask}>{editId ? "Update" : "Add"}</button>
      </div>

      <input
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search task..."
      />

      <ul>
        {filtered.map((t) => (
          <li key={t.id} className={t.completed ? "completed" : ""}>
            <div className="left">
              <input
                type="checkbox"
                checked={t.completed}
                onChange={() => toggleComplete(t.id)}
              />
              <span>{t.text}</span>
              <small className="prio">{t.priority}</small>
            </div>
            <div className="actions">
              <button onClick={() => editTask(t)}>✏️</button>
              <button onClick={() => deleteTask(t.id)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
