import { useState } from "react";

export default function StateAndEvents() {
  const [message, setMessage] = useState("Waiting for a click");

  return (
    <section>
      <h2>Day 2.1 - State and Events</h2>
      <p>{message}</p>
      <button type="button" onClick={() => setMessage("The button was clicked")}>
        Update state
      </button>
    </section>
  );
}
