// Questions 21-25: check the rendered output for JSX expressions and props.
const answers = [
  "21. Hello, Diya!",
  "22. Total: 1000",
  "23. Not available",
  "24. Three items: JSX, Props, and Vite",
  "25. Welcome, Kabir",
];

export default function Task6() {
  return (
    <section>
      <h2>Questions 21-25 - Predict the Output</h2>
      <ol>{answers.map((answer) => <li key={answer}>{answer}</li>)}</ol>
    </section>
  );
}
