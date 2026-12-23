// Day 2.3 exercise: effects, timer cleanup, and the activity log.
import Day2Exercise from "./components/Day2Exercise.jsx";

function App() {
  return (
    <>
      <header className="app-header">
        <div className="inner">
          <h1>Day 2 — State, Events &amp; Effects</h1>
          <p>
            Interactive lab covering useState, controlled inputs, functional
            updates, and useEffect cleanup
          </p>
        </div>
      </header>
      <Day2Exercise />
    </>
  );
}

export default App;
