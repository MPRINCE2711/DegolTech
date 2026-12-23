const students = [
  { id: 1, name: "Aarav", course: "MERN" },
  { id: 2, name: "Priya", course: "React" },
  { id: 3, name: "Neel", course: "Node.js" },
  { id: 4, name: "Diya", course: "React" },
  { id: 5, name: "Kabir", course: "MERN" },
];

// Exercise 2: render student names and courses with stable keys.
export default function Task3() {
  return (
    <section>
      <h2>Exercise 2 - Student List</h2>
      <p>Total students: {students.length}</p>
      <ul>
        {students.map((student) => (
          <li key={student.id}>{student.name} - {student.course}</li>
        ))}
      </ul>
    </section>
  );
}
