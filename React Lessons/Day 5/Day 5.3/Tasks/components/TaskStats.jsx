function TaskStats({ total, completed, remaining, onClearCompleted }) {
  return (
    <section className="panel" aria-label="Task statistics">
      <div className="stats-grid">
        <div className="stat-box">
          <span>Total Tasks</span>
          <strong>{total}</strong>
        </div>
        <div className="stat-box">
          <span>Completed</span>
          <strong>{completed}</strong>
        </div>
        <div className="stat-box">
          <span>Remaining</span>
          <strong>{remaining}</strong>
        </div>
        {completed > 0 && (
          <div
            className="stat-box"
          >
            <button
              type="button"
              className="btn btn-danger"
              onClick={onClearCompleted}
            >
              Clear Completed ({completed})
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default TaskStats;
