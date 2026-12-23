function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state-box error-box" role="alert">
      <p>
        <strong>Error:</strong> {message}
      </p>
      {onRetry && (
        <button type="button" className="btn" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
