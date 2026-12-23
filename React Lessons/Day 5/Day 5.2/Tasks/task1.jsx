import { useState } from "react";
import CartNavbar from "./CartNavbar.jsx";
import ProductCard from "./ProductCard.jsx";

const products = [
  { id: 1, name: "Keyboard", price: 750 },
  { id: 2, name: "Mouse", price: 400 },
  { id: 3, name: "Headphones", price: 1200 },
];

// Day 5.2 Exercise 1: keep the cart in App and pass handlers to children.
export default function Task1() {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart((current) => {
      const match = current.find((item) => item.id === product.id);
      return match
        ? current.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        : [...current, { ...product, quantity: 1 }];
    });
  }

  return (
    <section>
      <h2>Shared Cart Counter</h2>
      <CartNavbar cart={cart} onClear={() => setCart([])} />
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={addToCart} />
      ))}
    </section>
  );
}
