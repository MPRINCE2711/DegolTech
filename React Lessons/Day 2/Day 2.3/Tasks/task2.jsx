import { useState } from "react";

// Debugging challenge: update state instead of assigning to the state variable.
export default function Task2() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount((value) => value + 1);
  }

  return (
    <section>
      <h2>Day 2 - Debugged Counter</h2>
      <p>{count}</p>
      <button type="button" onClick={increase}>Increase</button>
      <p>Pass the handler to onClick; do not call it while rendering.</p>
    </section>
  );
}
