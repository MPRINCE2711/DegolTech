export default function CourseCard({ title, duration, level, published }) {
  return (
    <article>
      <h3>{title}</h3>
      <p>Duration: {duration}</p>
      <p>Level: {level}</p>
      <p>Status: {published ? "Published" : "Draft"}</p>
    </article>
  );
}
