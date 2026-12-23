import { useState } from "react";

// Day 2.2 exercise: useState, click events, and functional state updates.
export default function StateExercise() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <section>
      <h2>Day 2.2 - Counter</h2>
      <p>Count: {count}</p>
      <label>
        Step
        <select value={step} onChange={(event) => setStep(Number(event.target.value))}>
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={5}>5</option>
        </select>
      </label>
      <button type="button" onClick={() => setCount((value) => value + step)}>
        Increase
      </button>
      <button
        type="button"
        disabled={count === 0}
        onClick={() => setCount((value) => Math.max(0, value - step))}
      >
        Decrease
      </button>
      <button type="button" onClick={() => setCount(0)}>
        Reset
      </button>
    </section>
  );
}
