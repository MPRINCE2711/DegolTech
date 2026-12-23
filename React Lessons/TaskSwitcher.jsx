import { useState } from "react";

export default function TaskSwitcher({ tasks }) {
  const [activeId, setActiveId] = useState(tasks[0].id);
  const activeTask = tasks.find((task) => task.id === activeId);
  const ActiveTask = activeTask.component;

  return (
    <div>
      <label htmlFor="practice-task">Choose a practice task</label>
      <select
        id="practice-task"
        value={activeId}
        onChange={(event) => setActiveId(event.target.value)}
      >
        {tasks.map((task) => (
          <option key={task.id} value={task.id}>{task.title}</option>
        ))}
      </select>
      <ActiveTask />
    </div>
  );
}
