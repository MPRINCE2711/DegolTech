import { useState } from "react";

const initialStudents = [
  { id: 1, name: "Aarav", course: "MERN" },
  { id: 2, name: "Priya", course: "React" },
  { id: 3, name: "Neel", course: "Node.js" },
  { id: 4, name: "Diya", course: "React" },
  { id: 5, name: "Kabir", course: "MERN" },
];

function StudentManagement() {
  const [students, setStudents] = useState(initialStudents);
  const [showList, setShowList] = useState(true);
  const [onlyReact, setOnlyReact] = useState(false);
  const [search, setSearch] = useState("");
  const [newName, setNewName] = useState("");
  const [newCourse, setNewCourse] = useState("React");

  const filteredStudents = students.filter((student) => {
    const matchesCourse = !onlyReact || student.course === "React";
    const matchesSearch = student.name
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    return matchesCourse && matchesSearch;
  });

  const handleAddStudent = (e) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;

    setStudents((prev) => [
      ...prev,
      { id: Date.now(), name: trimmed, course: newCourse },
    ]);
    setNewName("");
  };

  const handleRemove = (id) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };

  return (
    <section className="section">
      <div className="section-header">
        <div>
          <h2>Section D — Student Management List</h2>
          <p className="muted">
            Total students: <strong>{students.length}</strong> | Showing:{" "}
            <strong>{filteredStudents.length}</strong>
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setShowList((prev) => !prev)}
        >
          {showList ? "Hide List" : "Show List"}
        </button>
      </div>

      <form className="controls-inline" onSubmit={handleAddStudent}>
        <input
          type="text"
          value={newName}
          placeholder="New student name"
          aria-label="New student name"
          onChange={(e) => setNewName(e.target.value)}
        />
        <select
          value={newCourse}
          aria-label="Course"
          onChange={(e) => setNewCourse(e.target.value)}
        >
          <option value="React">React</option>
          <option value="MERN">MERN</option>
          <option value="Node.js">Node.js</option>
        </select>
        <button type="submit" className="btn">
          Add Student
        </button>
      </form>

      <div className="controls-inline">
        <input
          type="search"
          value={search}
          placeholder="Search student by name..."
          aria-label="Search student by name"
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          type="button"
          className={`btn ${onlyReact ? "btn-active" : "btn-secondary"}`}
          onClick={() => setOnlyReact((prev) => !prev)}
        >
          {onlyReact ? "Showing React Only" : "Filter: React Only"}
        </button>
      </div>

      {!showList ? (
        <div className="empty-state">
          The student list is currently hidden. Click "Show List" to display it.
        </div>
      ) : filteredStudents.length > 0 ? (
        <ul className="student-list">
          {filteredStudents.map((student) => (
            <li key={student.id} className="student-item">
              <div>
                <strong>{student.name}</strong>{" "}
                <span className="muted">— {student.course}</span>
              </div>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => handleRemove(student.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          {students.length === 0
            ? "No students in the list yet. Add a student above."
            : "No students match your current search or filter."}
        </div>
      )}
    </section>
  );
}

export default StudentManagement;
