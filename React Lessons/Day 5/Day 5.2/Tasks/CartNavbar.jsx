export default function CartNavbar({ cart, onClear }) {
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <nav>
      <strong>Cart: {itemCount} items - ₹{totalPrice}</strong>{" "}
      <button type="button" onClick={onClear}>Clear cart</button>
    </nav>
  );
}
