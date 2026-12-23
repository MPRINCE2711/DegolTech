import { useState } from "react";
import Panel from "./Panel.jsx";

// Day 1.3 Task 4: reuse a panel with paragraph, list, and button children.
export default function Task4() {
  const [done, setDone] = useState(false);

  return (
    <section>
      <h2>Reusable Panel</h2>
      <Panel title="Announcement"><p>Practice a little React every day.</p></Panel>
      <Panel title="Topics">
        <ul><li>Props</li><li>Children</li><li>Reusable components</li></ul>
      </Panel>
      <Panel title="Checklist">
        <p>Children allow the panel to receive different content.</p>
        <button type="button" onClick={() => setDone(true)}>{done ? "Done" : "Mark done"}</button>
      </Panel>
    </section>
  );
}
