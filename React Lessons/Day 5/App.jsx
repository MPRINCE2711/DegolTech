import TaskSwitcher from "../TaskSwitcher.jsx";
import D52Task1 from "./Day 5.2/Tasks/task1.jsx";
import D52Task2 from "./Day 5.2/Tasks/task2.jsx";
import D52Task3 from "./Day 5.2/Tasks/task3.jsx";
import D52Task4 from "./Day 5.2/Tasks/task4.jsx";
import D53Task1 from "./Day 5.3/Tasks/task1.jsx";

const tasks = [
  { id: "5.2-1", title: "Day 5.2 - Shared Cart Counter", component: D52Task1 },
  { id: "5.2-2", title: "Day 5.2 - Immutable List Operations", component: D52Task2 },
  { id: "5.2-3", title: "Day 5.2 - Persistent Notes", component: D52Task3 },
  { id: "5.2-4", title: "Day 5.2 - Debugging", component: D52Task4 },
  { id: "5.3-1", title: "Day 5.3 - Task Manager", component: D53Task1 },
];

export default function App() {
  return <TaskSwitcher tasks={tasks} />;
}
