function CourseCatalogue({ courses }) {
  if (courses.length === 0) {
    return (
      <div className="empty-state">
        No courses are available right now. Check back soon!
      </div>
    );
  }

  return (
    <div className="card-grid">
      {courses.map((course) => (
        <article key={course.id} className="card">
          <h3>{course.title}</h3>
          <p>Duration: {course.duration}</p>
          <span
            className={`badge ${course.isOpen ? "badge-success" : "badge-danger"}`}
          >
            {course.isOpen ? "Enrolment Open" : "Enrolment Closed"}
          </span>
        </article>
      ))}
    </div>
  );
}

export default CourseCatalogue;
