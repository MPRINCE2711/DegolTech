import { useEffect, useState } from "react";
import { getProductsByCategory } from "../../Day 6.3/Tasks/services/productService.js";

// Debugging challenge: refetch by category and handle loading, error, and empty states.
export default function Task4() {
  const [category, setCategory] = useState("smartphones");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setLoading(true);
        setError("");
        const result = await getProductsByCategory(category, controller.signal);
        setProducts(result.products || []);
      } catch (requestError) {
        if (requestError.name !== "AbortError") setError(requestError.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [category, retry]);

  return (
    <section>
      <h2>Debugging Challenge - Products by Category</h2>
      <label>
        Category
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="smartphones">Smartphones</option>
          <option value="laptops">Laptops</option>
          <option value="beauty">Beauty</option>
        </select>
      </label>
      {loading && <p>Loading products...</p>}
      {!loading && error && <p role="alert">{error}</p>}
      {!loading && !error && products.length === 0 && <p>No products found.</p>}
      {!loading && !error && products.length > 0 && (
        <ul>{products.map((product) => <li key={product.id}>{product.title}</li>)}</ul>
      )}
      <button type="button" onClick={() => setRetry((value) => value + 1)}>Retry</button>
    </section>
  );
}
