// Day 1.2 Task 3: use conditions to display the student's result.
export default function Task3() {
  const student = { name: "Diya", subject: "React", marks: 86 };
  const passed = student.marks >= 40;

  return (
    <section>
      <h2>Student Result</h2>
      <p>{student.name} - {student.subject}: {student.marks}</p>
      <p>{passed ? "Passed" : "Failed"}</p>
      {student.marks >= 80 && <p>Distinction</p>}
    </section>
  );
}
