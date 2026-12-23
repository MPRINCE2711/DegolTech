// Day 6.3 exercise: API explorer with loading, error, and empty states.
import { useEffect, useState } from "react";
import { getRecipes, searchRecipes } from "./services/recipeService.js";
import SearchBar from "./components/SearchBar.jsx";
import ItemGrid from "./components/ItemGrid.jsx";
import ItemDetails from "./components/ItemDetails.jsx";
import Loader from "./components/Loader.jsx";
import ErrorMessage from "./components/ErrorMessage.jsx";
import EmptyState from "./components/EmptyState.jsx";
import UserDirectory from "./components/UserDirectory.jsx";
import PostsWithComments from "./components/PostsWithComments.jsx";

function formatTimestamp(date) {
  return date.toTimeString().slice(0, 8);
}

function App() {
  const [tab, setTab] = useState("explorer");
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loadedQuery, setLoadedQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    if (tab !== "explorer") return undefined;

    const controller = new AbortController();

    async function loadRecipes() {
      try {
        setLoading(true);
        setError("");
        const trimmed = query.trim();
        const data = trimmed
          ? await searchRecipes(trimmed, controller.signal)
          : await getRecipes(12, controller.signal);

        setRecipes(data.recipes || []);
        setLoadedQuery(trimmed);
        setLastUpdated(formatTimestamp(new Date()));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to fetch recipes.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadRecipes();
    return () => controller.abort();
  }, [query, retryCount, tab]);

  const hasCurrentResults = loadedQuery === query.trim();

  return (
    <>
      <header className="app-header">
        <div className="inner">
          <div>
            <h1>Day 6 — Recipe Explorer</h1>
            <p>
              Real API fetching with AbortController, service layer, and .env
            </p>
          </div>

          <nav className="tab-bar" aria-label="Day 6 sections">
            <button
              type="button"
              className={`tab-btn ${tab === "explorer" ? "active" : ""}`}
              onClick={() => setTab("explorer")}
            >
              Recipe Explorer (6.3)
            </button>
            <button
              type="button"
              className={`tab-btn ${tab === "users" ? "active" : ""}`}
              onClick={() => setTab("users")}
            >
              Users (Ex 1 &amp; 3)
            </button>
            <button
              type="button"
              className={`tab-btn ${tab === "posts" ? "active" : ""}`}
              onClick={() => setTab("posts")}
            >
              Posts (Ex 2)
            </button>
          </nav>
        </div>
      </header>

      <main className="container">
        {tab === "explorer" && (
          <>
            <SearchBar
              query={query}
              onChange={setQuery}
              onClear={() => setQuery("")}
            />

            {selectedId && (
              <ItemDetails
                recipeId={selectedId}
                onClose={() => setSelectedId(null)}
              />
            )}

            {loading && <Loader count={8} message="Loading recipes..." />}

            {!loading && error && (
              <ErrorMessage
                message={error}
                onRetry={() => setRetryCount((c) => c + 1)}
              />
            )}

            {!loading && !error && hasCurrentResults && recipes.length === 0 && (
              <EmptyState
                message={`No recipes found for "${query.trim()}". Try another keyword.`}
              />
            )}

            {!loading && !error && hasCurrentResults && recipes.length > 0 && (
              <>
                <ItemGrid
                  recipes={recipes}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                />
                {lastUpdated && (
                  <p className="last-updated">Last updated at {lastUpdated}</p>
                )}
              </>
            )}
          </>
        )}

        {tab === "users" && <UserDirectory />}
        {tab === "posts" && <PostsWithComments />}
      </main>
    </>
  );
}

export default App;
