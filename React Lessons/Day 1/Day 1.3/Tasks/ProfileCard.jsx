export default function ProfileCard({
  name,
  role = "Learner",
  department,
  completedCourses,
}) {
  return (
    <article>
      <h3>{name}</h3>
      <p>Role: {role}</p>
      <p>Department: {department}</p>
      <p>Completed courses: {completedCourses}</p>
    </article>
  );
}
