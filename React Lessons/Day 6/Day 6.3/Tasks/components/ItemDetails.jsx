import { useEffect, useState } from "react";
import { getRecipeById } from "../services/recipeService.js";
import Loader from "./Loader.jsx";
import ErrorMessage from "./ErrorMessage.jsx";

function ItemDetails({ recipeId, onClose }) {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadDetails() {
      try {
        setLoading(true);
        setError("");
        const data = await getRecipeById(recipeId, controller.signal);
        setRecipe(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Could not load recipe details.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadDetails();
    return () => controller.abort();
  }, [recipeId, retryCount]);

  return (
    <section className="details-panel" aria-label="Recipe details">
      <div className="details-header">
        <h2>{loading ? "Loading Recipe..." : recipe?.name || "Recipe Details"}</h2>
        <button type="button" className="btn btn-secondary" onClick={onClose}>
          Close
        </button>
      </div>

      {loading && <Loader inline message="Loading recipe details..." />}

      {!loading && error && (
        <ErrorMessage
          message={error}
          onRetry={() => setRetryCount((c) => c + 1)}
        />
      )}

      {!loading && !error && recipe && (
        <div className="details-layout">
          <img src={recipe.image} alt={recipe.name} />
          <div>
            <div className="meta-pills">
              <span className="pill">{recipe.cuisine}</span>
              <span className="pill">{recipe.difficulty}</span>
              <span className="pill">Rating {recipe.rating} ★</span>
              <span className="pill">{recipe.caloriesPerServing} kcal</span>
              <span className="pill">
                Prep {recipe.prepTimeMinutes}m + Cook {recipe.cookTimeMinutes}m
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
              {recipe.instructions.map((step, index) => (
                <li key={`${recipe.id}-step-${index}`}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </section>
  );
}

export default ItemDetails;
