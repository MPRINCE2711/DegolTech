import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="state-box">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>
        The page you are looking for does not exist or may have moved.
      </p>
      <Link to="/" className="btn">
        Back to Home
      </Link>
    </section>
  );
}

export default NotFoundPage;
