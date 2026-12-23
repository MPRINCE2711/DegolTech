// Question 29: render two reusable profile cards with different props.
import ProfileCard from "./components/ProfileCard.jsx";
import { profiles } from "./data/learningData.js";

export default function Task2() {
  return (
    <section>
      <h2>Question 29 - Profile Cards</h2>
      {profiles.slice(0, 2).map((profile) => (
        <ProfileCard key={profile.id} {...profile} />
      ))}
    </section>
  );
}
