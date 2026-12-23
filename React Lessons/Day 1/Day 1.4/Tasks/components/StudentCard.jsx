function StudentCard({ name, role = "Learner", completedTasks = 0 }) {
  return (
    <article className="card">
      <h3>{name}</h3>
      <p>Track: {role}</p>
      <p>Completed tasks: {completedTasks}</p>
    </article>
  );
}

export default StudentCard;
