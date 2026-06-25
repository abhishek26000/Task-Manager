import React, { useEffect, useState, useCallback } from "react";
import TaskForm from "./components/TaskForm";
import StatusFilter from "./components/StatusFilter";
import TaskList from "./components/TaskList";
import { fetchTasks } from "./api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState(""); // "" = All
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = useCallback(async (status) => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchTasks(status);
      setTasks(data);
    } catch (err) {
      setError(err.message || "Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks(statusFilter);
  }, [statusFilter, loadTasks]);

  function handleTaskCreated() {
    loadTasks(statusFilter);
  }

  function handleStatusChange(updatedTask) {
    setTasks((prevTasks) =>
      prevTasks
        .map((task) => (task.id === updatedTask.id ? updatedTask : task))
        
        .filter((task) => !statusFilter || task.status === statusFilter)
    );
  }

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Task Manager</h1>

      <TaskForm onTaskCreated={handleTaskCreated} />

      <h2>Tasks</h2>
      <StatusFilter value={statusFilter} onChange={setStatusFilter} />
      <TaskList
        tasks={tasks}
        onStatusChange={handleStatusChange}
        loading={loading}
        error={error}
      />
    </div>
  );
}

export default App;
