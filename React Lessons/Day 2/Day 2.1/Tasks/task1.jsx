import { useState } from "react";

// Day 2.1 Practice: show the live input, count, and 20-character warning.
export default function Task1() {
  const [text, setText] = useState("");
  const tooLong = text.length > 20;

  return (
    <section>
      <h2>Character Counter</h2>
      <label>
        Enter text
        <input value={text} onChange={(event) => setText(event.target.value)} />
      </label>
      <p>{text || "Your text will appear here."}</p>
      <p>Characters: {text.length}</p>
      {tooLong && <p role="status">Your text is longer than 20 characters.</p>}
    </section>
  );
}
