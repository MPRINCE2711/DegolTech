import Footer from "../../Day 1.1/Tasks/Footer.jsx";
import Header from "../../Day 1.1/Tasks/Header.jsx";
import StudentList from "../../Day 1.4/Tasks/components/StudentList.jsx";
import { students } from "../../Day 1.4/Tasks/data/learningData.js";

// Day 1.3 Task 5: keep App small by composing components from separate files.
export default function Task5() {
  return (
    <>
      <Header />
      <main>
        <h2>Student Directory</h2>
        <StudentList students={students} />
      </main>
      <Footer />
    </>
  );
}
