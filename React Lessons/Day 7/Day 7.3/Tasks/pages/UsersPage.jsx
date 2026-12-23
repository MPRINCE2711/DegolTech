import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { getUsers } from "../services/userService.js";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

function UsersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const gender = searchParams.get("gender") || "All";
  const search = searchParams.get("search") || "";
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
        const data = await getUsers(30, controller.signal);
        setUsers(data.users || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Could not load users.");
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

  const updateFilter = (nextGender, nextSearch) => {
    const next = {};
    if (nextGender && nextGender !== "All") next.gender = nextGender;
    if (nextSearch) next.search = nextSearch;
    setSearchParams(next, { replace: true });
  };

  const filtered = users.filter((user) => {
    const matchesGender = gender === "All" || user.gender === gender;
    const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
    const matchesSearch = fullName.includes(search.trim().toLowerCase());
    return matchesGender && matchesSearch;
  });

  return (
    <div>
      <h1>Community Users (Day 7.2 Exercises 2 &amp; 3)</h1>

      <div className="toolbar">
        <select
          aria-label="Filter by gender"
          value={gender}
          onChange={(e) => updateFilter(e.target.value, search)}
        >
          <option value="All">All Genders</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <input
          type="search"
          aria-label="Search users by name"
          placeholder="Search users by name..."
          value={search}
          onChange={(e) => updateFilter(gender, e.target.value)}
        />
      </div>

      {loading && <Loader message="Loading users..." />}
      {!loading && error && (
        <ErrorMessage
          message={error}
          onRetry={() => setRetryCount((c) => c + 1)}
        />
      )}
      {!loading && !error && filtered.length === 0 && (
        <div className="state-box">No users match the selected filters.</div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="card-grid">
          {filtered.map((user) => (
            <Link
              key={user.id}
              to={`/users/${user.id}`}
              className="card"
            >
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
                Gender: {user.gender}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default UsersPage;
