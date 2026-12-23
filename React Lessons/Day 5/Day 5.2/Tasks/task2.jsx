import { useState } from "react";

// Day 5.2 Exercise 2: update a number list without changing the old array.
export default function Task2() {
  const [numbers, setNumbers] = useState([8, 3, 5]);

  return (
    <section>
      <h2>Immutable List Operations</h2>
      <p>{numbers.join(", ")}</p>
      <button type="button" onClick={() => setNumbers((items) => [...items, Math.ceil(Math.random() * 20)])}>
        Add random
      </button>
      <button type="button" onClick={() => setNumbers((items) => items.slice(1))}>
        Remove first
      </button>
      <button type="button" onClick={() => setNumbers((items) => [...items].sort((a, b) => a - b))}>
        Sort ascending
      </button>
      <button type="button" onClick={() => setNumbers((items) => items.map((item) => item * 2))}>
        Double all
      </button>
    </section>
  );
}
