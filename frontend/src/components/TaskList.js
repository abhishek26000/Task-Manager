import React from "react";
import { updateTask } from "../api";

const STATUS_OPTIONS = [
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In Progress" },
  { value: "done", label: "Done" },
];

function TaskList({ tasks, onStatusChange, loading, error }) {
  async function handleStatusChange(taskId, newStatus) {
    try {
      const updatedTask = await updateTask(taskId, { status: newStatus });
      onStatusChange(updatedTask);
    } catch (err) {
      // eslint-disable-next-line no-alert
      alert(`Failed to update status: ${err.message}`);
    }
  }

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (tasks.length === 0) {
    return <p>No tasks found.</p>;
  }

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tasks.map((task) => (
        <li
          key={task.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "4px",
            padding: "12px",
            marginBottom: "10px",
          }}
        >
          <strong>{task.title}</strong>
          {task.description && <p style={{ margin: "4px 0" }}>{task.description}</p>}
          <div style={{ marginTop: "8px" }}>
            <label>
              Status:{" "}
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(task.id, e.target.value)}
              >
                {STATUS_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
