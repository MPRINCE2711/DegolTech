import { useEffect, useState } from "react";

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem("day-5-debug-tasks") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

// Day 5.2 Debugging Challenge: update tasks immutably and derive the count.
export default function Task4() {
  const [tasks, setTasks] = useState(loadTasks);
  const completed = tasks.filter((task) => task.done).length;

  useEffect(() => {
    localStorage.setItem("day-5-debug-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask() {
    setTasks((current) => [
      ...current,
      { id: `${Date.now()}-${Math.random()}`, title: "Practice React", done: false },
    ]);
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) => task.id === id ? { ...task, done: !task.done } : task)
    );
  }

  return (
    <section>
      <h2>Fixed Task List</h2>
      <button type="button" onClick={addTask}>Add</button>
      <p>Completed: {completed}</p>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <button type="button" onClick={() => toggleTask(task.id)}>
              {task.done ? "Done" : "Mark done"}: {task.title}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
