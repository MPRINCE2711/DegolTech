import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById } from "../services/userService.js";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

function UserDetailsPage() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError("");
        const data = await getUserById(userId, controller.signal);
        setUser(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Could not load user profile.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();
    return () => controller.abort();
  }, [userId, retryCount]);

  return (
    <div>
      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      {loading && <Loader message="Loading user profile..." />}
      {!loading && error && (
        <ErrorMessage
          message={error}
          onRetry={() => setRetryCount((c) => c + 1)}
        />
      )}

      {!loading && !error && user && (
        <article className="panel">
          <div>
            <img
              src={user.image}
              alt={`${user.firstName} ${user.lastName}`}
            />
            <div>
              <h1>
                {user.firstName} {user.lastName}
              </h1>
              <p>
                {user.company?.title} at {user.company?.name}
              </p>
            </div>
          </div>

          <ul>
            <li>
              <strong>Email:</strong> {user.email}
            </li>
            <li>
              <strong>Phone:</strong> {user.phone}
            </li>
            <li>
              <strong>City:</strong> {user.address?.city}
            </li>
            <li>
              <strong>Company:</strong> {user.company?.name}
            </li>
          </ul>
        </article>
      )}
    </div>
  );
}

export default UserDetailsPage;
