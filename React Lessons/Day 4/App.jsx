import TaskSwitcher from "../TaskSwitcher.jsx";
import D42Task1 from "./Day 4.2/Tasks/task1.jsx";
import D42Task2 from "./Day 4.2/Tasks/task2.jsx";
import D42Task3 from "./Day 4.2/Tasks/task3.jsx";
import D42Task4 from "./Day 4.2/Tasks/task4.jsx";
import D42Task5 from "./Day 4.2/Tasks/task5.jsx";
import D44Task1 from "./Day 4.4/Tasks/task1.jsx";

const tasks = [
  { id: "4.2-1", title: "Day 4.2 - Contact Form", component: D42Task1 },
  { id: "4.2-2", title: "Day 4.2 - Registration Form", component: D42Task2 },
  { id: "4.2-3", title: "Day 4.2 - Character Counter", component: D42Task3 },
  { id: "4.2-4", title: "Day 4.2 - Student Registration", component: D42Task4 },
  { id: "4.2-5", title: "Day 4.2 - Debugging Practice", component: D42Task5 },
  { id: "4.4-1", title: "Day 4.4 - Forms and Validation", component: D44Task1 },
];

export default function App() {
  return <TaskSwitcher tasks={tasks} />;
}
