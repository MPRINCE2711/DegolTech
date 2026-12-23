export default function LearningGoals({ goals }) {
  return <section><h2>Learning Goals</h2><ul>{goals.map((goal) => <li key={goal}>{goal}</li>)}</ul></section>;
}
