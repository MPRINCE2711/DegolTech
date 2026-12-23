const products = [
  { id: 1, name: "Keyboard", price: 750, available: true },
  { id: 2, name: "Mouse", price: 400, available: false },
  { id: 3, name: "Monitor", price: 6500, available: true },
  { id: 4, name: "Webcam", price: 2200, available: false },
];

// Day 1.2 Task 5: show product prices and availability conditionally.
export default function Task5() {
  return (
    <section>
      <h2>Product Availability</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} - ₹{product.price} - {product.available ? "Available" : "Out of Stock"}
          </li>
        ))}
      </ul>
    </section>
  );
}
