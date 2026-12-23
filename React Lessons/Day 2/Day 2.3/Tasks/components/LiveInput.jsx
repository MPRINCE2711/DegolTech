function LiveInput({ name, onNameChange }) {
  return (
    <section className="card">
      <h2>Live Controlled Input</h2>
      <p className="muted">Displays typed text and character count live.</p>

      <div className="field">
        <label htmlFor="learner-name">Your Name</label>
        <input
          id="learner-name"
          type="text"
          value={name}
          placeholder="Type your name..."
          onChange={(e) => onNameChange(e.target.value)}
        />
      </div>

      <div className={`status-box ${name.trim() ? "" : "off"}`}>
        {name.trim() ? (
          <strong>Hello, {name}!</strong>
        ) : (
          <span>Please enter your name</span>
        )}
      </div>

      <p className="muted">
        Character count: <strong>{name.length}</strong>
      </p>
    </section>
  );
}

export default LiveInput;
