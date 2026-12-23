const technologies = ["React", "Node.js", "MongoDB"];

// Day 1.1 Task 2: show a learner's introduction and learning goals.
export default function Task2() {
  return (
    <main>
      <h2>Personal Learning Page</h2>
      <p>Name: Prince</p>
      <p>Role: Full Stack Intern</p>
      <p>Current goal: build a small React app.</p>
      <h3>Technologies I want to learn</h3>
      <ul>{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
    </main>
  );
}
