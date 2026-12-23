function ActivityList({ activities, onClear }) {
  return (
    <section className="card activity-card">
      <div>
        <h2>Activity Log (Array State)</h2>
        {activities.length > 0 && (
          <button type="button" className="btn btn-outline" onClick={onClear}>
            Clear Log
          </button>
        )}
      </div>

      {activities.length === 0 ? (
        <p className="muted">
          No activities recorded yet. Try clicking the controls above.
        </p>
      ) : (
        <ul className="activity-list">
          {activities.map((item) => (
            <li key={item.id}>
              <span>{item.message}</span>
              <span className="activity-time">{item.time}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ActivityList;
