import { useEffect, useState } from "react";

// Exercise 4: keep the browser tab title in sync with the counter.
export default function Task4() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const oldTitle = document.title;
    document.title = `Count: ${count} | Day 2 React`;
    return () => {
      document.title = oldTitle;
    };
  }, [count]);

  return (
    <section>
      <h2>Exercise 4 - Browser Title</h2>
      <p>Count: {count}</p>
      <button type="button" onClick={() => setCount((value) => value + 1)}>
        Increase
      </button>
      <button type="button" onClick={() => setCount(0)}>Reset</button>
    </section>
  );
}
