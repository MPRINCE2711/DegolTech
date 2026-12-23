const brokenExample = "<h2>Welcome!</p>";
const fixedExample = "<h2>Welcome!</h2>";

// Day 1.1 Task 5: spot the mismatched tag and compare the corrected JSX.
export default function Task5() {
  return (
    <section>
      <h2>Debugging Practice</h2>
      <p>Broken example:</p>
      <pre><code>{brokenExample}</code></pre>
      <p>The opening and closing tags do not match.</p>
      <p>Corrected example:</p>
      <pre><code>{fixedExample}</code></pre>
    </section>
  );
}
