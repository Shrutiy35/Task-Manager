import { useState, useEffect } from "react";
import { sanitize, validateTitle } from "../utils/validators.js";

const TaskForm = ({ onSave, initialTask, actionLabel }) => {
  const [task, setTask] = useState({ title: "", description: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialTask) {
      setTask({
        title: initialTask.title || "",
        description: initialTask.description || "",
      });
    }
  }, [initialTask]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setTask((prev) => ({ ...prev, [name]: sanitize(value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validateTitle(task.title)) {
      return setError("Task title is required.");
    }
    setError("");
    onSave(task);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label>
        Title
        <input
          name="title"
          value={task.title}
          onChange={handleChange}
          placeholder="Task title"
          required
        />
      </label>
      <label>
        Description
        <textarea
          name="description"
          value={task.description}
          onChange={handleChange}
          placeholder="Optional description"
          rows={4}
        />
      </label>
      {error && <p className="status-message error">{error}</p>}
      <button type="submit">{actionLabel}</button>
    </form>
  );
};

export default TaskForm;
