import { useState } from "react";

const lessons = [
  { id: 1, title: "JSX and Components", completed: true },
  { id: 2, title: "State and Events", completed: true },
  { id: 3, title: "Forms", completed: false },
];

// Day 3.2 exercise: conditional messages and rendering a filtered list.
export default function RenderingExercise() {
  const [showCompleted, setShowCompleted] = useState(false);
  const visibleLessons = lessons.filter(
    (lesson) => !showCompleted || lesson.completed
  );

  return (
    <section>
      <h2>Day 3.2 - Conditional and List Rendering</h2>
      <button
        type="button"
        onClick={() => setShowCompleted((current) => !current)}
      >
        {showCompleted ? "Show every lesson" : "Show completed lessons"}
      </button>
      {visibleLessons.length === 0 ? (
        <p>No lessons match this filter.</p>
      ) : (
        <ul>
          {visibleLessons.map((lesson) => (
            <li key={lesson.id}>
              {lesson.title} - {lesson.completed ? "Complete" : "In progress"}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
