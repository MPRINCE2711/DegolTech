import CourseCard from "./CourseCard.jsx";

const courses = [
  { id: 1, title: "React Basics", duration: "2 weeks", level: "Beginner", published: true },
  { id: 2, title: "React State", duration: "1 week", level: "Beginner", published: false },
  { id: 3, title: "React Router", duration: "1 week", level: "Intermediate", published: true },
  { id: 4, title: "React Testing", duration: "2 weeks", level: "Intermediate", published: false },
];

// Day 1.3 Task 2: display course props and their publication status.
export default function Task2() {
  return (
    <section>
      <h2>Course Cards</h2>
      {courses.map((course) => <CourseCard key={course.id} {...course} />)}
    </section>
  );
}
