
const API_BASE_URL = "http://localhost:8000";

/**
 * Fetch all tasks, optionally filtered by status.
 * @param {string} status 
 */
export async function fetchTasks(status) {
  const url = status
    ? `${API_BASE_URL}/api/tasks/?status=${encodeURIComponent(status)}`
    : `${API_BASE_URL}/api/tasks/`;

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    const message =
      (data && (data.status || data.detail || JSON.stringify(data))) ||
      "Failed to load tasks.";
    throw new Error(message);
  }

  return data;
}

/**
 * Create a new task.
 * @param {{title: string, description: string}} taskData
 */
export async function createTask(taskData) {
  const response = await fetch(`${API_BASE_URL}/api/tasks/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(taskData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(formatErrorMessage(data));
  }

  return data;
}

/**
 * Update a task's status (or any field) via PATCH.
 * @param {number} id
 * @param {object} updates
 */
export async function updateTask(id, updates) {
  const response = await fetch(`${API_BASE_URL}/api/tasks/${id}/`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(formatErrorMessage(data));
  }

  return data;
}

function formatErrorMessage(errorData) {
  if (!errorData || typeof errorData !== "object") {
    return "Something went wrong. Please try again.";
  }

  const parts = [];
  for (const [field, value] of Object.entries(errorData)) {
    const message = Array.isArray(value) ? value.join(" ") : value;
    parts.push(`${field}: ${message}`);
  }

  return parts.length > 0 ? parts.join(" | ") : "Something went wrong.";
}
