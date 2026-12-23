import { useState } from "react";
import Panel from "./components/Panel.jsx";

// Question 31: compose a reusable panel with different children.
export default function Task4() {
  const [reviewed, setReviewed] = useState(false);

  return (
    <section>
      <h2>Question 31 - Reusable Panel</h2>
      <Panel title="Notice"><p>Children let a panel show any content.</p></Panel>
      <Panel title="Checklist">
        <ul><li>Use props</li><li>Render a list</li></ul>
        <button type="button" onClick={() => setReviewed(true)}>
          {reviewed ? "Reviewed" : "Mark reviewed"}
        </button>
      </Panel>
    </section>
  );
}
