import StudentCard from "./StudentCard.jsx";

function StudentList({ students }) {
  if (students.length === 0) {
    return <div className="empty-state">No students found.</div>;
  }

  return (
    <div className="card-grid">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          name={student.name}
          role={student.role}
          completedTasks={student.completedTasks}
        />
      ))}
    </div>
  );
}

export default StudentList;
