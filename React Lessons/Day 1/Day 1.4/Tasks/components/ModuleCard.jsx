function ModuleCard({ title, duration, status }) {
  const isCompleted = status === "Completed";

  return (
    <article className="card">
      <h3>{title}</h3>
      <p>Duration: {duration}</p>
      <span className={`badge ${isCompleted ? "badge-success" : "badge-warn"}`}>
        {isCompleted ? "Completed — Great work!" : "Pending — Up next"}
      </span>
    </article>
  );
}

export default ModuleCard;
