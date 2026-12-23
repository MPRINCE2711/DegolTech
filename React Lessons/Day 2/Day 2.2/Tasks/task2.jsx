import { useState } from "react";

// Exercise 2: show and hide a message with Boolean state.
export default function Task2() {
  const [visible, setVisible] = useState(false);

  return (
    <section>
      <h2>Exercise 2 - Show and Hide</h2>
      <button type="button" onClick={() => setVisible((value) => !value)}>
        {visible ? "Hide Message" : "Show Message"}
      </button>
      {visible && <p>The message is visible.</p>}
    </section>
  );
}
