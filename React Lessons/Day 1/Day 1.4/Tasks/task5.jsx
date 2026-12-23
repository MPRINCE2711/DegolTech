// Question 32: split student data into a reusable, keyed list.
import StudentList from "./components/StudentList.jsx";
import { students } from "./data/learningData.js";

export default function Task5() {
  return (
    <section>
      <h2>Question 32 - Student Directory</h2>
      <StudentList students={students} />
    </section>
  );
}
