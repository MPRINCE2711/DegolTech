// Question 30: render courses and handle an empty catalogue.
import CourseCatalogue from "./components/CourseCatalogue.jsx";
import { courses } from "./data/learningData.js";

export default function Task3() {
  return (
    <section>
      <h2>Question 30 - Course Catalogue</h2>
      <CourseCatalogue courses={courses} />
      <CourseCatalogue courses={[]} />
    </section>
  );
}
