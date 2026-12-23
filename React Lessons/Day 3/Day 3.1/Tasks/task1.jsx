function AgeMessage({ age }) {
  return <p>{age >= 18 ? "Eligible to vote" : "Not eligible to vote"}</p>;
}

// Day 3.1 Practice: render an age message from a component prop.
export default function Task1() {
  return (
    <section>
      <h2>Age Message</h2>
      <AgeMessage age={20} />
      <AgeMessage age={16} />
    </section>
  );
}
