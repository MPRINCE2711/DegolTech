import { useEffect, useRef, useState } from "react";

function TaskForm({ onAddTask, error, onClearError }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Study");
  const [dueDate, setDueDate] = useState("");
  const titleInputRef = useRef(null);

  // Focus task input on initial mount
  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const added = onAddTask({ title, priority, category, dueDate });
    if (added) {
      setTitle("");
      setDueDate("");
      titleInputRef.current?.focus();
    } else {
      titleInputRef.current?.focus();
    }
  };

  return (
    <section className="panel">
      <form onSubmit={handleSubmit}>
        <div className="task-form-grid">
          <div className="field">
            <label htmlFor="task-title-input">Task Title</label>
            <input
              ref={titleInputRef}
              id="task-title-input"
              type="text"
              value={title}
              placeholder="e.g. Revise lifting state up"
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) onClearError();
              }}
            />
          </div>

          <div className="field">
            <label htmlFor="task-priority">Priority</label>
            <select
              id="task-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="task-category">Category</label>
            <select
              id="task-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Study">Study</option>
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="task-due">Due Date</label>
            <input
              id="task-due"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <button type="submit" className="btn">
            Add Task
          </button>
        </div>
        {error && (
          <p className="error-text" role="alert">
            {error}
          </p>
        )}
      </form>
    </section>
  );
}

export default TaskForm;
