export default function SkillList({ skills }) {
  if (skills.length === 0) return <p>No skills added yet.</p>;

  return <ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>;
}
