// Day 1.2 Task 1: render an introduction card using JSX expressions.
export default function Task1() {
  const name = "Prince";
  const course = "BCA";
  const topic = "React";
  const completedModules = 2;

  return (
    <section>
      <h2>{name}</h2>
      <p>Course: {course}</p>
      <p>Learning: {topic}</p>
      <p>Completed modules: {completedModules}</p>
      {completedModules > 0 && <p>Great start - keep going!</p>}
    </section>
  );
}
