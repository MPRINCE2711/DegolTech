import { useState } from "react";

// Day 1.1 Task 1: check the Vite and React project setup steps.
const steps = [
  "Vite React project created",
  "Dependencies installed",
  "Development server started",
  "App.jsx and main.jsx located",
];

export default function Task1() {
  const [done, setDone] = useState([]);

  function toggleStep(step) {
    setDone((current) =>
      current.includes(step)
        ? current.filter((item) => item !== step)
        : [...current, step]
    );
  }

  return (
    <section>
      <h2>Task 1 - Project Setup</h2>
      <ul>
        {steps.map((step) => (
          <li key={step}>
            <label>
              <input
                type="checkbox"
                checked={done.includes(step)}
                onChange={() => toggleStep(step)}
              />
              {step}
            </label>
          </li>
        ))}
      </ul>
      <p>Project steps checked: {done.length} / {steps.length}</p>
    </section>
  );
}
