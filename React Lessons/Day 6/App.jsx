import TaskSwitcher from "../TaskSwitcher.jsx";
import D62Task1 from "./Day 6.2/Tasks/task1.jsx";
import D62Task2 from "./Day 6.2/Tasks/task2.jsx";
import D62Task3 from "./Day 6.2/Tasks/task3.jsx";
import D62Task4 from "./Day 6.2/Tasks/task4.jsx";
import D63Task1 from "./Day 6.3/Tasks/task1.jsx";

const tasks = [
  { id: "6.2-1", title: "Day 6.2 - User Directory", component: D62Task1 },
  { id: "6.2-2", title: "Day 6.2 - Posts and Comments", component: D62Task2 },
  { id: "6.2-3", title: "Day 6.2 - Service Layer", component: D62Task3 },
  { id: "6.2-4", title: "Day 6.2 - Debugging Challenge", component: D62Task4 },
  { id: "6.3-1", title: "Day 6.3 - API Explorer", component: D63Task1 },
];

export default function App() {
  return <TaskSwitcher tasks={tasks} />;
}
