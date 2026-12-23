import { useState } from "react";

const initialTasks = [
  { id: 1, title: "Read conditional rendering notes", completed: true },
  { id: 2, title: "Practice map() and filter()", completed: true },
  { id: 3, title: "Fix missing React key warnings", completed: false },
];

function CompletedTasks() {
  const [tasks, setTasks] = useState(initialTasks);

  const completedTasks = tasks.filter((task) => task.completed);

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  return (
    <section className="section">
      <h2>Exercise 3 — Completed Tasks</h2>
      <p className="muted">
        Uses <code>filter()</code> and <code>map()</code>; shows an empty state
        when none are completed.
      </p>

      <div className="controls-inline">
        {tasks.map((task) => (
          <button
            key={task.id}
            type="button"
            className={`btn ${task.completed ? "btn-active" : "btn-secondary"}`}
            onClick={() => toggleTask(task.id)}
          >
            {task.completed ? "✓ " : "○ "}
            {task.title}
          </button>
        ))}
      </div>

      {completedTasks.length > 0 ? (
        <ul className="student-list">
          {completedTasks.map((task) => (
            <li key={task.id} className="student-item">
              <span>{task.title}</span>
              <span className="badge badge-done">
                Completed
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">No completed tasks</div>
      )}
    </section>
  );
}

export default CompletedTasks;
