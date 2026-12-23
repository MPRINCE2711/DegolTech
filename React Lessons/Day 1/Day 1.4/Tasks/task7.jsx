const students = [
  { id: 1, name: "Aarav" },
  { id: 2, name: "Diya" },
];

function StudentCard() {
  return <h2>Student Profile</h2>;
}

// Questions 26-28: show the corrected JSX, component name, and stable key.
export default function Task7() {
  return (
    <section>
      <h2>Questions 26-28 - Debugged JSX</h2>
      <div className="container">
        <h3>React Training</h3>
        <img src="/logo.png" alt="Logo" />
      </div>
      <StudentCard />
      <ul>{students.map((student) => <li key={student.id}>{student.name}</li>)}</ul>
      <p>Use className, close JSX tags, capitalize component names, and add keys.</p>
    </section>
  );
}
