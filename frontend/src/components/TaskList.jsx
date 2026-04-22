const TaskList = ({ tasks, onEdit, onDelete }) => {
  if (!tasks.length) {
    return <p className="empty-state">No tasks yet. Add one to get started.</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article key={task._id} className="task-card">
          <div>
            <h3>{task.title}</h3>
            <p>{task.description || "No description provided."}</p>
          </div>
          <div className="task-actions">
            <button onClick={() => onEdit(task)}>Edit</button>
            <button className="danger" onClick={() => onDelete(task._id)}>
              Delete
            </button>
          </div>
        </article>
      ))}
    </div>
  );
};

export default TaskList;
