function CourseCard({ course, onToggleStatus }) {
  const isCompleted = course.status === "Completed";

  return (
    <article className="course-card">
      <h3>{course.title}</h3>
      <p>Student: {course.student}</p>
      <p>Track: {course.track}</p>

      <div>
        <span
          className={`badge ${isCompleted ? "badge-done" : "badge-active"}`}
        >
          {isCompleted ? "Completed" : "Active"}
        </span>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => onToggleStatus(course.id)}
        >
          {isCompleted ? "Mark Active" : "Mark Completed"}
        </button>
      </div>
    </article>
  );
}

export default CourseCard;
