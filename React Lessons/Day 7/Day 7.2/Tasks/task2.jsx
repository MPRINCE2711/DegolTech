import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUsers } from "../../Day 7.3/Tasks/services/userService.js";

// Exercise 2: list users and link each one to its profile route.
export default function Task2() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        const result = await getUsers(10, controller.signal);
        setUsers(result.users || []);
      } catch (requestError) {
        if (requestError.name !== "AbortError") setError(requestError.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadUsers();
    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p role="alert">Could not load users: {error}</p>;

  return (
    <section>
      <h2>Exercise 2 - User List and Profile</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>{user.firstName} {user.lastName}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
