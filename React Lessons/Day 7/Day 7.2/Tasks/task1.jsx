import { Link } from "react-router-dom";

// Day 7.2 exercise: basic page navigation with React Router.
export default function BasicRoutingExercise() {
  return (
    <section>
      <h1>Day 7.2 - Basic Routing</h1>
      <p>This page is part of the routing exercise.</p>
      <nav aria-label="Exercise links">
        <Link to="/">Home</Link>{" "}
        <Link to="/recipes">Recipes</Link>{" "}
        <Link to="/about">About</Link>
        <Link to="/users-exercise">User list</Link>{" "}
        <Link to="/users-filters">URL filters</Link>
      </nav>
    </section>
  );
}
