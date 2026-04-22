const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";

const getToken = () => localStorage.getItem("taskmanager_token");

const request = async (endpoint, options = {}) => {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const json = await response.json().catch(() => null);
  if (!response.ok) {
    const err = json || { msg: "Network error" };
    if (json?.errors?.length) {
      err.msg = json.errors.map((item) => item.msg).join(" ");
    }
    throw err;
  }
  return json;
};

export const registerUser = (payload) =>
  request("/auth/register", { method: "POST", body: JSON.stringify(payload) });

export const loginUser = (payload) =>
  request("/auth/login", { method: "POST", body: JSON.stringify(payload) });

export const fetchTasks = () => request("/tasks");
export const createTask = (payload) =>
  request("/tasks", { method: "POST", body: JSON.stringify(payload) });
export const updateTask = (id, payload) =>
  request(`/tasks/${id}`, { method: "PUT", body: JSON.stringify(payload) });
export const deleteTask = (id) =>
  request(`/tasks/${id}`, { method: "DELETE" });

export const saveToken = (token) => {
  localStorage.setItem("taskmanager_token", token);
};

export const clearToken = () => {
  localStorage.removeItem("taskmanager_token");
};

export const isAuthenticated = () => Boolean(getToken());
