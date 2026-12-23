import { useEffect, useState } from "react";

function IntervalTimer({ onLog }) {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return undefined;

    const timerId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // Cleanup prevents duplicate intervals and memory leaks
    return () => {
      clearInterval(timerId);
    };
  }, [running]);

  const handleToggle = () => {
    setRunning((prev) => {
      const next = !prev;
      onLog(next ? "Session timer resumed" : "Session timer paused");
      return next;
    });
  };

  const handleReset = () => {
    setSeconds(0);
    onLog("Session timer reset to 0s");
  };

  return (
    <section className="card">
      <h2>Interval Timer (Effect Cleanup)</h2>
      <p className="muted">
        Uses <code>setInterval</code> inside <code>useEffect</code> with{" "}
        <code>clearInterval</code> cleanup.
      </p>

      <div className="timer-value">{seconds}s</div>
      <p className="muted">Status: {running ? "Running" : "Paused"}</p>

      <div className="btn-row">
        <button type="button" className="btn" onClick={handleToggle}>
          {running ? "Pause Timer" : "Start Timer"}
        </button>
        <button type="button" className="btn btn-outline" onClick={handleReset}>
          Reset Timer
        </button>
      </div>
    </section>
  );
}

export default IntervalTimer;
