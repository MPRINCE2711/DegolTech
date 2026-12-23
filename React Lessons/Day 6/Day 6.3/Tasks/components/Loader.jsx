function Loader({ message = "Loading...", count = 8, inline = false }) {
  if (inline) {
    return (
      <div className="state-box" role="status">
        {message}
      </div>
    );
  }

  const placeholders = Array.from({ length: count }, (_, idx) => idx);

  return (
    <div aria-busy="true" aria-label={message}>
      <div className="card-grid">
        {placeholders.map((num) => (
          <div key={num} className="skeleton-card">
            <div className="skeleton-img" />
            <div className="skeleton-line" />
            <div className="skeleton-line" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Loader;
