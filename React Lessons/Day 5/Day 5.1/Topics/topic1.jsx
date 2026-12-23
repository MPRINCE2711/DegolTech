import { useState } from "react";

export default function LiftingState() {
  const [tasks, setTasks] = useState(["Review React"]);

  function addTask() {
    setTasks((currentTasks) => [...currentTasks, "Practice state"]);
  }

  return (
    <section>
      <h2>Day 5.1 - Lifting State and Immutable Updates</h2>
      <button type="button" onClick={addTask}>Add task</button>
      <ul>{tasks.map((task) => <li key={task}>{task}</li>)}</ul>
    </section>
  );
}
