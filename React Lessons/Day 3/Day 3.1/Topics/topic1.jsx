const courses = ["React", "JavaScript", "Node.js"];

export default function ConditionalAndListRendering() {
  const isEnrolled = courses.length > 0;

  return (
    <section>
      <h2>Day 3.1 - Conditional and List Rendering</h2>
      {isEnrolled ? (
        <ul>{courses.map((course) => <li key={course}>{course}</li>)}</ul>
      ) : (
        <p>No courses yet.</p>
      )}
    </section>
  );
}
