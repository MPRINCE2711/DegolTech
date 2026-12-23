function ToggleFeature({
  showMessage,
  onToggleMessage,
  featureEnabled,
  onToggleFeature,
}) {
  return (
    <section className="card">
      <h2>Show / Hide &amp; Feature Switch</h2>
      <p className="muted">Boolean state controls visibility and active mode.</p>

      <div className="btn-row">
        <button type="button" className="btn" onClick={onToggleMessage}>
          {showMessage ? "Hide Message" : "Show Message"}
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={onToggleFeature}
        >
          Focus Mode: {featureEnabled ? "ON" : "OFF"}
        </button>
      </div>

      {showMessage && (
        <div className="status-box">
          State updates trigger a React re-render automatically — no manual DOM
          edits needed!
        </div>
      )}

      <div className={`status-box ${featureEnabled ? "" : "off"}`}>
        Focus Mode is currently{" "}
        <strong>{featureEnabled ? "Enabled" : "Disabled"}</strong>.
      </div>
    </section>
  );
}

export default ToggleFeature;
