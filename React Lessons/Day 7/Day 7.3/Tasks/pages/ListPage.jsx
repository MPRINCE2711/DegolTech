import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getRecipes, searchRecipes } from "../services/recipeService.js";
import ItemCard from "../components/ItemCard.jsx";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

function ListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("search") || "";
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError("");
        const trimmed = query.trim();
        const data = trimmed
          ? await searchRecipes(trimmed, controller.signal)
          : await getRecipes(16, controller.signal);
        setRecipes(data.recipes || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Could not load recipes.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();
    return () => controller.abort();
  }, [query, retryCount]);

  const handleSearchChange = (e) => {
    const nextValue = e.target.value;
    if (nextValue) {
      setSearchParams({ search: nextValue }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <div>
      <h1>Recipes Catalogue</h1>

      <div className="toolbar">
        <input
          type="search"
          aria-label="Search recipes"
          placeholder="Search recipes (synced to URL)..."
          value={query}
          onChange={handleSearchChange}
        />
        {query && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSearchParams({}, { replace: true })}
          >
            Clear
          </button>
        )}
      </div>

      {loading && <Loader message="Loading recipes..." />}

      {!loading && error && (
        <ErrorMessage
          message={error}
          onRetry={() => setRetryCount((c) => c + 1)}
        />
      )}

      {!loading && !error && recipes.length === 0 && (
        <div className="state-box">
          No recipes matched <strong>"{query}"</strong>.
        </div>
      )}

      {!loading && !error && recipes.length > 0 && (
        <div className="card-grid">
          {recipes.map((recipe) => (
            <ItemCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ListPage;
