import { useState } from "react";

// Day 4.2 exercise: controlled inputs, required fields, and form submission.
export default function ContactExercise() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sentTo, setSentTo] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setSentTo("");
      return;
    }
    setSentTo(name.trim());
    setName("");
    setMessage("");
  }

  return (
    <section>
      <h2>Day 4.2 - Contact Form</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          Message
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </label>
        <button type="submit">Send</button>
      </form>
      {sentTo && <p role="status">Thanks, {sentTo}.</p>}
    </section>
  );
}
