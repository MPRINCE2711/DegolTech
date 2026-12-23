import { useEffect, useState } from "react";
import { getUsers } from "../services/userService.js";
import Loader from "./Loader.jsx";
import ErrorMessage from "./ErrorMessage.jsx";
import EmptyState from "./EmptyState.jsx";

function UserDirectory() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError("");
        const data = await getUsers(10, controller.signal);
        setUsers(data.users || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load users.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();
    return () => controller.abort();
  }, [retryCount]);

  if (loading) return <Loader inline message="Loading users..." />;
  if (error) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => setRetryCount((c) => c + 1)}
      />
    );
  }
  if (users.length === 0) return <EmptyState message="No users found." />;

  return (
    <section>
      <h2>Day 6.2 Exercises 1 &amp; 3 — User Directory (Service Layer)</h2>
      <div className="card-grid">
        {users.map((user) => (
          <article key={user.id} className="item-card">
            <img
              src={user.image}
              alt={`${user.firstName} ${user.lastName}`}
              className="user-avatar"
            />
            <h3>
              {user.firstName} {user.lastName}
            </h3>
            <p>
              {user.email}
            </p>
            <p>
              Company: {user.company?.name}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default UserDirectory;
