export default function ProductCard({ product, onAdd }) {
  return (
    <article>
      <h3>{product.name}</h3>
      <p>Price: ₹{product.price}</p>
      <button type="button" onClick={() => onAdd(product)}>Add to cart</button>
    </article>
  );
}
