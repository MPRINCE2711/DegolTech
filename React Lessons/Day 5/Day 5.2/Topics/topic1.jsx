import { useEffect, useState } from "react";

export default function BrowserStorage() {
  const [name, setName] = useState(() => localStorage.getItem("learner-name") || "");

  useEffect(() => {
    localStorage.setItem("learner-name", name);
  }, [name]);

  return (
    <section>
      <h2>Day 5.2 - Local Storage</h2>
      <label>
        Saved name
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
    </section>
  );
}
