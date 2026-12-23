function Greeting({ name }) {
  return <p>Welcome, {name}.</p>;
}

export default function ComponentsAndProps() {
  return (
    <section>
      <h2>Day 1.3 - Components and Props</h2>
      <Greeting name="Student" />
    </section>
  );
}
