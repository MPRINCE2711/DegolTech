import TaskSwitcher from "../TaskSwitcher.jsx";
import D21Task1 from "./Day 2.1/Tasks/task1.jsx";
import D22Task1 from "./Day 2.2/Tasks/task1.jsx";
import D22Task2 from "./Day 2.2/Tasks/task2.jsx";
import D22Task3 from "./Day 2.2/Tasks/task3.jsx";
import D22Task4 from "./Day 2.2/Tasks/task4.jsx";
import D22Task5 from "./Day 2.2/Tasks/task5.jsx";
import D23Task1 from "./Day 2.3/Tasks/task1.jsx";
import D23Task2 from "./Day 2.3/Tasks/task2.jsx";

const tasks = [
  { id: "2.1-1", title: "Day 2.1 - Character Counter", component: D21Task1 },
  { id: "2.2-1", title: "Day 2.2 - Counter", component: D22Task1 },
  { id: "2.2-2", title: "Day 2.2 - Show and Hide", component: D22Task2 },
  { id: "2.2-3", title: "Day 2.2 - Live Input", component: D22Task3 },
  { id: "2.2-4", title: "Day 2.2 - Browser Title", component: D22Task4 },
  { id: "2.2-5", title: "Day 2.2 - Debugging", component: D22Task5 },
  { id: "2.3-1", title: "Day 2.3 - State and Effects App", component: D23Task1 },
  { id: "2.3-2", title: "Day 2.3 - Debugged Counter", component: D23Task2 },
];

export default function App() {
  return <TaskSwitcher tasks={tasks} />;
}
