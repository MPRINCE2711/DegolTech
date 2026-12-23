import TaskSwitcher from "../TaskSwitcher.jsx";
import D11Task1 from "./Day 1.1/Tasks/task1.jsx";
import D11Task2 from "./Day 1.1/Tasks/task2.jsx";
import D11Task3 from "./Day 1.1/Tasks/task3.jsx";
import D11Task4 from "./Day 1.1/Tasks/task4.jsx";
import D11Task5 from "./Day 1.1/Tasks/task5.jsx";
import D12Task1 from "./Day 1.2/Tasks/task1.jsx";
import D12Task2 from "./Day 1.2/Tasks/task2.jsx";
import D12Task3 from "./Day 1.2/Tasks/task3.jsx";
import D12Task4 from "./Day 1.2/Tasks/task4.jsx";
import D12Task5 from "./Day 1.2/Tasks/task5.jsx";
import D12Task6 from "./Day 1.2/Tasks/task6.jsx";
import D13Task1 from "./Day 1.3/Tasks/task1.jsx";
import D13Task2 from "./Day 1.3/Tasks/task2.jsx";
import D13Task3 from "./Day 1.3/Tasks/task3.jsx";
import D13Task4 from "./Day 1.3/Tasks/task4.jsx";
import D13Task5 from "./Day 1.3/Tasks/task5.jsx";
import D14Task1 from "./Day 1.4/Tasks/task1.jsx";
import D14Task2 from "./Day 1.4/Tasks/task2.jsx";
import D14Task3 from "./Day 1.4/Tasks/task3.jsx";
import D14Task4 from "./Day 1.4/Tasks/task4.jsx";
import D14Task5 from "./Day 1.4/Tasks/task5.jsx";
import D14Task6 from "./Day 1.4/Tasks/task6.jsx";
import D14Task7 from "./Day 1.4/Tasks/task7.jsx";

const tasks = [
  { id: "1.1-1", title: "Day 1.1 - Project Setup", component: D11Task1 },
  { id: "1.1-2", title: "Day 1.1 - Personal Learning Page", component: D11Task2 },
  { id: "1.1-3", title: "Day 1.1 - Page Content", component: D11Task3 },
  { id: "1.1-4", title: "Day 1.1 - Component Practice", component: D11Task4 },
  { id: "1.1-5", title: "Day 1.1 - Debugging Practice", component: D11Task5 },
  { id: "1.2-1", title: "Day 1.2 - Introduction Card", component: D12Task1 },
  { id: "1.2-2", title: "Day 1.2 - Shopping Bill", component: D12Task2 },
  { id: "1.2-3", title: "Day 1.2 - Student Result", component: D12Task3 },
  { id: "1.2-4", title: "Day 1.2 - Course List", component: D12Task4 },
  { id: "1.2-5", title: "Day 1.2 - Product Availability", component: D12Task5 },
  { id: "1.2-6", title: "Day 1.2 - Mini Dashboard", component: D12Task6 },
  { id: "1.3-1", title: "Day 1.3 - Profile Cards", component: D13Task1 },
  { id: "1.3-2", title: "Day 1.3 - Course Cards", component: D13Task2 },
  { id: "1.3-3", title: "Day 1.3 - Skills List", component: D13Task3 },
  { id: "1.3-4", title: "Day 1.3 - Reusable Panel", component: D13Task4 },
  { id: "1.3-5", title: "Day 1.3 - Separate File Refactoring", component: D13Task5 },
  { id: "1.4-1", title: "Day 1.4 - Internship Dashboard", component: D14Task1 },
  { id: "1.4-2", title: "Day 1.4 - Profile Card", component: D14Task2 },
  { id: "1.4-3", title: "Day 1.4 - Course Catalogue", component: D14Task3 },
  { id: "1.4-4", title: "Day 1.4 - Panel", component: D14Task4 },
  { id: "1.4-5", title: "Day 1.4 - Student Directory", component: D14Task5 },
  { id: "1.4-6", title: "Day 1.4 - Output Questions", component: D14Task6 },
  { id: "1.4-7", title: "Day 1.4 - JSX Debugging", component: D14Task7 },
];

export default function App() {
  return <TaskSwitcher tasks={tasks} />;
}
