function EmptyState({ message = "No items found." }) {
  return <div className="state-box">{message}</div>;
}

export default EmptyState;
