function ProfileCard({
  name,
  role = "Learner",
  skills = [],
  completedCourses = 0,
}) {
  return (
    <article className="card">
      <h3>{name}</h3>
      <p>Role: {role}</p>
      <p>Completed courses: {completedCourses}</p>
      <ul className="skill-list">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </article>
  );
}

export default ProfileCard;
