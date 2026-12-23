import ProfileCard from "./ProfileCard.jsx";

const profiles = [
  { id: 1, name: "Aarav", role: "Frontend Intern", department: "Web", completedCourses: 3 },
  { id: 2, name: "Diya", department: "Design", completedCourses: 2 },
  { id: 3, name: "Kabir", role: "Backend Intern", department: "Platform", completedCourses: 4 },
];

// Day 1.3 Task 1: reuse a profile component and test its default role.
export default function Task1() {
  return (
    <section>
      <h2>Reusable Profile Cards</h2>
      {profiles.map((profile) => <ProfileCard key={profile.id} {...profile} />)}
    </section>
  );
}
