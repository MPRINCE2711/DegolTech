import { useState } from "react";

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <section className="section">
      <h2>Exercise 1 — Login Status</h2>
      <p className="muted">Uses ternary conditional rendering for message and label.</p>

      <p>
        {isLoggedIn ? "Welcome back!" : "Please log in."}
      </p>

      <button
        type="button"
        className="btn"
        onClick={() => setIsLoggedIn((prev) => !prev)}
      >
        {isLoggedIn ? "Log Out" : "Log In"}
      </button>
    </section>
  );
}

export default LoginStatus;
