import { useState } from "react";

const initialCourses = [
  { id: 1, title: "React", duration: "2 weeks", level: "Beginner" },
  { id: 2, title: "JavaScript", duration: "3 weeks", level: "Beginner" },
  { id: 3, title: "Node.js", duration: "3 weeks", level: "Intermediate" },
  { id: 4, title: "Express", duration: "2 weeks", level: "Intermediate" },
  { id: 5, title: "MongoDB", duration: "2 weeks", level: "Beginner" },
];

// Day 1.2 Task 4: render a course array and test its empty state.
export default function Task4() {
  const [courses, setCourses] = useState(initialCourses);

  return (
    <section>
      <h2>Course List</h2>
      <button type="button" onClick={() => setCourses([])}>Clear courses</button>
      {courses.length === 0 ? (
        <p>No courses are available.</p>
      ) : (
        <ul>
          {courses.map((course) => (
            <li key={course.id}>{course.title} - {course.duration} - {course.level}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
