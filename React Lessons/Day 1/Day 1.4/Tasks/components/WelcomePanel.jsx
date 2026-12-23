function WelcomePanel({ learnerName, totalModules, completedModules }) {
  const pendingModules = totalModules - completedModules;

  return (
    <section className="welcome-panel">
      <h2>Welcome, {learnerName}!</h2>
      <p>
        Track your React Fundamentals progress across setup, JSX, components,
        and props.
      </p>
      <div className="summary-grid">
        <div className="summary-stat">
          <span>Total Modules</span>
          <strong>{totalModules}</strong>
        </div>
        <div className="summary-stat">
          <span>Completed</span>
          <strong>{completedModules}</strong>
        </div>
        <div className="summary-stat">
          <span>Pending</span>
          <strong>{pendingModules}</strong>
        </div>
      </div>
    </section>
  );
}

export default WelcomePanel;
