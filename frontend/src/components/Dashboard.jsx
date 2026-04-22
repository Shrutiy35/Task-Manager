import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  clearToken,
  createTask,
  deleteTask,
  fetchTasks,
  updateTask,
} from "../api.js";
import TaskForm from "./TaskForm.jsx";
import TaskList from "./TaskList.jsx";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const navigate = useNavigate();

  const refreshTasks = async () => {
    try {
      setLoading(true);
      const data = await fetchTasks();
      setTasks(data);
    } catch (error) {
      setMessage({ type: "error", text: error.msg || "Unable to load tasks." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshTasks();
  }, []);

  const handleLogout = () => {
    clearToken();
    navigate("/login");
  };

  const handleSaveTask = async (payload) => {
    try {
      if (editingTask) {
        await updateTask(editingTask._id, payload);
        setMessage({ type: "success", text: "Task updated successfully." });
      } else {
        await createTask(payload);
        setMessage({ type: "success", text: "Task created successfully." });
      }
      setEditingTask(null);
      refreshTasks();
    } catch (error) {
      setMessage({ type: "error", text: error.msg || "Unable to save task." });
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setMessage({ type: "", text: "" });
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setMessage({ type: "success", text: "Task deleted." });
      refreshTasks();
    } catch (error) {
      setMessage({ type: "error", text: error.msg || "Unable to delete task." });
    }
  };

  return (
    <section className="dashboard-shell">
      <div className="dashboard-header">
        <div>
          <h2>Protected Dashboard</h2>
          <p>Manage your tasks using your secure JWT session.</p>
        </div>
        <button className="logout" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {message.text && (
        <div className={`status-message ${message.type}`}>{message.text}</div>
      )}

      <div className="dashboard-grid">
        <div className="panel card">
          <h3>{editingTask ? "Edit Task" : "Create Task"}</h3>
          <TaskForm
            onSave={handleSaveTask}
            initialTask={editingTask}
            actionLabel={editingTask ? "Update Task" : "Add Task"}
          />
        </div>

        <div className="panel card">
          <h3>Your Tasks</h3>
          {loading ? (
            <p>Loading tasks…</p>
          ) : (
            <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete} />
          )}
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
