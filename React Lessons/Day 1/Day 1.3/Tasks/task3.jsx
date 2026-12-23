import SkillList from "./SkillList.jsx";

// Day 1.3 Task 3: pass an array through props and show its empty state.
export default function Task3() {
  return (
    <section>
      <h2>Skills</h2>
      <SkillList skills={["JavaScript", "React", "Git"]} />
      <SkillList skills={[]} />
    </section>
  );
}
