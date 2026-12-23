import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { getRecipeById } from "../services/recipeService.js";
import Loader from "../components/Loader.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

function DetailsPage() {
  const { id } = useParams();
  const numericId = Number(id);
  const navigate = useNavigate();
  const location = useLocation();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRecipe() {
      try {
        setLoading(true);
        setNotFound(false);
        setError("");
        const data = await getRecipeById(id, controller.signal);
        setRecipe(data);
      } catch (err) {
        if (err.name === "AbortError") return;
        if (err.status === 404) {
          setNotFound(true);
        } else {
          setError(err.message || "Failed to load recipe.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadRecipe();
    return () => controller.abort();
  }, [id, retryCount]);

  // Extra requirement: sync document.title with item title & restore on cleanup
  useEffect(() => {
    const originalTitle = document.title;
    if (recipe?.name) {
      document.title = `${recipe.name} | RecipeHub`;
    }
    return () => {
      document.title = originalTitle;
    };
  }, [recipe]);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/recipes");
    }
  };

  return (
    <div>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/recipes">Recipes</Link>
        <span>/</span>
        <span>{recipe?.name || location.pathname.split("/").pop()}</span>
      </nav>

      <div className="nav-actions">
        <button type="button" className="btn btn-secondary" onClick={handleBack}>
          ← Back to List
        </button>

        <div>
          <button
            type="button"
            className="btn btn-secondary"
            disabled={!Number.isFinite(numericId) || numericId <= 1}
            onClick={() => navigate(`/recipes/${numericId - 1}`)}
          >
            Previous
          </button>
          <button
            type="button"
            className="btn"
            disabled={!Number.isFinite(numericId)}
            onClick={() => navigate(`/recipes/${numericId + 1}`)}
          >
            Next
          </button>
        </div>
      </div>

      {loading && <Loader message="Loading recipe details..." />}

      {!loading && notFound && (
        <div className="state-box">
          <h2>Recipe Not Found</h2>
          <p>We could not find a recipe with ID "{id}".</p>
          <Link to="/recipes" className="btn">
            Explore Recipes
          </Link>
        </div>
      )}

      {!loading && !notFound && error && (
        <ErrorMessage
          message={error}
          onRetry={() => setRetryCount((c) => c + 1)}
        />
      )}

      {!loading && !notFound && !error && recipe && (
        <article className="panel">
          <div className="details-grid">
            <img src={recipe.image} alt={recipe.name} />
            <div>
              <h1>{recipe.name}</h1>
              <div className="pill-row">
                <span className="pill">{recipe.cuisine}</span>
                <span className="pill">{recipe.difficulty}</span>
                <span className="pill">{recipe.rating} ★</span>
                <span className="pill">{recipe.caloriesPerServing} kcal</span>
                <span className="pill">
                  Prep {recipe.prepTimeMinutes}m &middot; Cook{" "}
                  {recipe.cookTimeMinutes}m
                </span>
              </div>

              <h3>Ingredients</h3>
              <ul>
                {recipe.ingredients.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3>Instructions</h3>
              <ol>
                {recipe.instructions.map((step, idx) => (
                  <li key={`${recipe.id}-inst-${idx}`}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}

export default DetailsPage;
