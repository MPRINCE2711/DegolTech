import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getRecipes } from "../services/recipeService.js";
import ItemCard from "../components/ItemCard.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

function HomePage() {
  const location = useLocation();
  const contactMessage = location.state?.contactMessage;
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadFeatured() {
      try {
        setLoading(true);
        setError("");
        const data = await getRecipes(4, controller.signal);
        setFeatured(data.recipes || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load featured recipes.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadFeatured();
    return () => controller.abort();
  }, [retryCount]);

  return (
    <div>
      {contactMessage && (
        <div className="success-banner" role="status">
          {contactMessage}
        </div>
      )}

      <section className="hero">
        <h1>Welcome to RecipeHub</h1>
        <p>
          Explore curated recipes powered by DummyJSON with full client-side
          routing, URL-synced search, dynamic detail pages, and responsive UI.
        </p>
        <Link to="/recipes" className="btn btn-light">
          Browse All Recipes
        </Link>
      </section>

      <section>
        <h2>Featured Recipes</h2>
        {loading && <Loader message="Loading featured recipes..." />}
        {!loading && error && (
          <ErrorMessage
            message={error}
            onRetry={() => setRetryCount((c) => c + 1)}
          />
        )}
        {!loading && !error && featured.length > 0 && (
          <div className="card-grid">
            {featured.map((recipe) => (
              <ItemCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;
