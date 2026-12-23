import { useState } from "react";

// Exercise 3: control an input and show its value and character count.
export default function Task3() {
  const [name, setName] = useState("");

  return (
    <section>
      <h2>Exercise 3 - Live Input</h2>
      <label>
        Your name
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      {name.trim() ? <p>Hello, {name}!</p> : <p>Please enter your name</p>}
      <p>Characters: {name.length}</p>
    </section>
  );
}
