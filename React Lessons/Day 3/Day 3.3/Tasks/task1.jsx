// Day 3.3 exercise: course filters and student management.
import { useState } from "react";
import FilterBar from "./components/FilterBar.jsx";
import StatusBanner from "./components/StatusBanner.jsx";
import CourseCard from "./components/CourseCard.jsx";
import LoginStatus from "./components/LoginStatus.jsx";
import CompletedTasks from "./components/CompletedTasks.jsx";
import StudentManagement from "./components/StudentManagement.jsx";

const initialCourses = [
  { id: 101, title: "React Fundamentals", student: "Aarav", track: "Frontend", status: "Completed" },
  { id: 102, title: "State & Effects", student: "Priya", track: "Frontend", status: "Completed" },
  { id: 103, title: "Conditional Rendering", student: "Neel", track: "Full Stack", status: "Active" },
  { id: 104, title: "Forms & Validation", student: "Diya", track: "Frontend", status: "Active" },
  { id: 105, title: "REST API Integration", student: "Kabir", track: "Full Stack", status: "Active" },
  { id: 106, title: "React Router Basics", student: "Meera", track: "Full Stack", status: "Completed" },
];

const emptyMessages = {
  All: "No courses available right now.",
  Active: "Great job! There are no active courses left.",
  Completed: "No courses have been marked completed yet.",
};

function App() {
  const [courses, setCourses] = useState(initialCourses);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const counts = {
    all: courses.length,
    active: courses.filter((c) => c.status === "Active").length,
    completed: courses.filter((c) => c.status === "Completed").length,
  };

  const filteredCourses = courses.filter((course) => {
    if (filter === "All") return true;
    return course.status === filter;
  });

  const handleToggleStatus = (id) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === id
          ? {
              ...course,
              status: course.status === "Completed" ? "Active" : "Completed",
            }
          : course
      )
    );
  };

  return (
    <>
      <header className="app-header">
        <div className="inner">
          <h1>Day 3 — Conditional &amp; List Rendering</h1>
          <p>
            Course &amp; Student Dashboard with filters, empty/loading/error
            states, and Student Management List
          </p>
        </div>
      </header>

      <main className="container">
        <section className="section">
          <div className="section-header">
            <div>
              <h2>Day 3.3 — Course &amp; Student Dashboard</h2>
              {filteredCourses.length > 0 && (
                <p className="muted">
                  Showing {filteredCourses.length} of {courses.length} courses
                </p>
              )}
            </div>

            <div className="controls-inline">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setError("");
                  setLoading((prev) => !prev);
                }}
              >
                {loading ? "Stop Loading" : "Simulate Loading"}
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => {
                  setLoading(false);
                  setError((prev) =>
                    prev ? "" : "Unable to load course data. Please try again."
                  );
                }}
              >
                {error ? "Clear Error" : "Simulate Error"}
              </button>
            </div>
          </div>

          <FilterBar activeFilter={filter} onChange={setFilter} counts={counts} />

          <StatusBanner loading={loading} error={error} />

          {!loading && !error && (
            filteredCourses.length > 0 ? (
              <div className="card-grid">
                {filteredCourses.map((course) => (
                  <CourseCard
                    key={course.id}
                    course={course}
                    onToggleStatus={handleToggleStatus}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">{emptyMessages[filter]}</div>
            )
          )}
        </section>

        <StudentManagement />

        <div className="two-col">
          <LoginStatus />
          <CompletedTasks />
        </div>
      </main>
    </>
  );
}

export default App;
