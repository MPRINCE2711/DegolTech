import { useEffect, useState } from "react";
import { getUsers } from "../../Day 6.3/Tasks/services/userService.js";

// Exercise 3: use the service layer instead of fetching inside this component.
export default function Task3() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    getUsers(10, controller.signal)
      .then((data) => setUsers(data.users || []))
      .catch((requestError) => {
        if (requestError.name !== "AbortError") setError(requestError.message);
      });

    return () => controller.abort();
  }, []);

  return (
    <section>
      <h2>Exercise 3 - Service Layer</h2>
      {error ? <p role="alert">{error}</p> : <p>Loaded {users.length} users through userService.</p>}
    </section>
  );
}
