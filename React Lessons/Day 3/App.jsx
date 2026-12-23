import TaskSwitcher from "../TaskSwitcher.jsx";
import D31Task1 from "./Day 3.1/Tasks/task1.jsx";
import D32Task1 from "./Day 3.2/Tasks/task1.jsx";
import D32Task2 from "./Day 3.2/Tasks/task2.jsx";
import D32Task3 from "./Day 3.2/Tasks/task3.jsx";
import D32Task4 from "./Day 3.2/Tasks/task4.jsx";
import D32Task5 from "./Day 3.2/Tasks/task5.jsx";
import D32Task6 from "./Day 3.2/Tasks/task6.jsx";
import D33Task1 from "./Day 3.3/Tasks/task1.jsx";

const tasks = [
  { id: "3.1-1", title: "Day 3.1 - Age Message", component: D31Task1 },
  { id: "3.2-1", title: "Day 3.2 - Conditional List", component: D32Task1 },
  { id: "3.2-2", title: "Day 3.2 - Login Status", component: D32Task2 },
  { id: "3.2-3", title: "Day 3.2 - Student List", component: D32Task3 },
  { id: "3.2-4", title: "Day 3.2 - Completed Tasks", component: D32Task4 },
  { id: "3.2-5", title: "Day 3.2 - Student Management", component: D32Task5 },
  { id: "3.2-6", title: "Day 3.2 - Debugging", component: D32Task6 },
  { id: "3.3-1", title: "Day 3.3 - Course and Student Dashboard", component: D33Task1 },
];

export default function App() {
  return <TaskSwitcher tasks={tasks} />;
}
