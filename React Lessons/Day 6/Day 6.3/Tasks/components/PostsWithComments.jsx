import { useEffect, useState } from "react";
import { getCommentsByPost, getPosts } from "../services/postService.js";
import Loader from "./Loader.jsx";
import ErrorMessage from "./ErrorMessage.jsx";

function PostsWithComments() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [commentsByPost, setCommentsByPost] = useState({});

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError("");
        const data = await getPosts(10, controller.signal);
        setPosts(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load posts.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();
    return () => controller.abort();
  }, []);

  const handleViewComments = async (postId) => {
    setCommentsByPost((prev) => ({
      ...prev,
      [postId]: { loading: true, data: prev[postId]?.data || [], error: "" },
    }));

    try {
      const comments = await getCommentsByPost(postId);
      setCommentsByPost((prev) => ({
        ...prev,
        [postId]: { loading: false, data: comments, error: "" },
      }));
    } catch (err) {
      setCommentsByPost((prev) => ({
        ...prev,
        [postId]: {
          loading: false,
          data: [],
          error: err.message || "Could not load comments.",
        },
      }));
    }
  };

  if (loading) return <Loader inline message="Loading posts..." />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section>
      <h2>Day 6.2 Exercise 2 — Posts &amp; Per-Post Comments</h2>
      {posts.map((post) => {
        const entry = commentsByPost[post.id];
        return (
          <article key={post.id} className="post-card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <button
              type="button"
              className="btn"
              onClick={() => handleViewComments(post.id)}
            >
              {entry?.loading ? "Loading comments..." : "View comments"}
            </button>

            {entry?.loading && (
              <p>
                Loading comments...
              </p>
            )}
            {entry?.error && (
              <p role="alert">
                {entry.error}
              </p>
            )}
            {entry && !entry.loading && !entry.error && entry.data.length > 0 && (
              <ul className="comments-list">
                {entry.data.map((comment) => (
                  <li key={comment.id}>
                    <strong>{comment.name}</strong> ({comment.email})
                    <p>{comment.body}</p>
                  </li>
                ))}
              </ul>
            )}
          </article>
        );
      })}
    </section>
  );
}

export default PostsWithComments;
