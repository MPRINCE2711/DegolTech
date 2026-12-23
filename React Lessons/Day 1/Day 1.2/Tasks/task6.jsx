import { useState } from "react";

const initialCourses = [
  { id: 1, title: "React", status: "Completed" },
  { id: 2, title: "JavaScript", status: "Completed" },
  { id: 3, title: "Node.js", status: "Pending" },
  { id: 4, title: "MongoDB", status: "Pending" },
];

// Day 1.2 Task 6: calculate dashboard totals from the course data.
export default function Task6() {
  const [courses, setCourses] = useState(initialCourses);
  const completed = courses.filter((course) => course.status === "Completed").length;
  const pending = courses.length - completed;

  return (
    <section>
      <h2>Mini Learning Dashboard</h2>
      <button type="button" onClick={() => setCourses([])}>Clear dashboard</button>
      {courses.length === 0 ? (
        <p>No courses are available.</p>
      ) : (
        <>
          <p>Total: {courses.length}; Completed: {completed}; Pending: {pending}</p>
          <ul>{courses.map((course) => <li key={course.id}>{course.title} - {course.status}</li>)}</ul>
        </>
      )}
    </section>
  );
}
