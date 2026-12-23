function CounterControl({ count, step, onStepChange, onUpdate, onReset }) {
  return (
    <section className="card">
      <h2>Counter Control</h2>
      <p className="muted">
        Never drops below 0. Also updates <code>document.title</code> via{" "}
        <code>useEffect</code>.
      </p>

      <div className="counter-display">{count}</div>

      <div className="field">
        <label htmlFor="step-input">Step value</label>
        <select
          id="step-input"
          value={step}
          onChange={(e) => onStepChange(Number(e.target.value))}
        >
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
      </div>

      <div className="btn-row">
        <button
          type="button"
          className="btn"
          onClick={() => onUpdate((prev) => prev + step, `Increased by ${step}`)}
        >
          + {step}
        </button>
        <button
          type="button"
          className="btn btn-outline"
          disabled={count === 0}
          onClick={() =>
            onUpdate((prev) => Math.max(0, prev - step), `Decreased by ${step}`)
          }
        >
          - {step}
        </button>
        <button type="button" className="btn btn-danger" onClick={onReset}>
          Reset
        </button>
      </div>

      <p className="muted">
        Functional updates based on previous state:
      </p>
      <div className="btn-row">
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => onUpdate((prev) => prev + 1, "Prev-state: +1")}
        >
          Prev + 1
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => onUpdate((prev) => prev + 5, "Prev-state: +5")}
        >
          Prev + 5
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => onUpdate((prev) => prev * 2, "Prev-state: x2")}
        >
          Prev × 2
        </button>
      </div>
    </section>
  );
}

export default CounterControl;
