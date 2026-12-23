// Day 1.2 Task 2: calculate the bill from the input values.
export default function Task2() {
  const product = "Keyboard";
  const price = 750;
  const quantity = 2;
  const discount = 100;
  const subtotal = price * quantity;
  const total = subtotal - discount;

  return (
    <section>
      <h2>Shopping Bill</h2>
      <p>{product}: ₹{price} x {quantity}</p>
      <p>Subtotal: ₹{subtotal}</p>
      <p>Discount: ₹{discount}</p>
      <p>Final total: ₹{total}</p>
    </section>
  );
}
