import { useEffect, useRef, useState } from "react";

function loadNote() {
  try {
    return localStorage.getItem("day-5-persistent-note") || "";
  } catch {
    return "";
  }
}

// Day 5.2 Exercise 3: load a saved note, focus the textarea, and save on click.
export default function Task3() {
  const [note, setNote] = useState(loadNote);
  const [message, setMessage] = useState("");
  const noteRef = useRef(null);

  useEffect(() => {
    noteRef.current?.focus();
  }, []);

  function saveNote() {
    try {
      localStorage.setItem("day-5-persistent-note", note);
      setMessage(`Saved at ${new Date().toLocaleTimeString()}`);
    } catch (error) {
      setMessage(`Could not save note: ${error.message}`);
    }
  }

  return (
    <section>
      <h2>Persistent Notes</h2>
      <label>
        Note
        <textarea ref={noteRef} value={note} onChange={(event) => setNote(event.target.value)} />
      </label>
      <button type="button" onClick={saveNote}>Save</button>
      {message && <p role="status">{message}</p>}
    </section>
  );
}
