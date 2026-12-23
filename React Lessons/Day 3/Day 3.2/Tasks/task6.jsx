const students = [
  { id: "student-1", name: "Aarav" },
  { id: "student-2", name: "Diya" },
];

// Debugging exercise: use a stable id so React can track each list item.
export default function Task6() {
  return (
    <section>
      <h2>Day 3 - Fixed List Keys</h2>
      <ul>{students.map((student) => <li key={student.id}>{student.name}</li>)}</ul>
    </section>
  );
}
